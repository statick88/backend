import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

type LockedPackage = {
  version?: unknown;
  resolved?: unknown;
  integrity?: unknown;
  link?: unknown;
};

type Version = readonly [number, number, number];

const repositoryRoot = resolve(__dirname, '..');

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function lockedEntries(): Array<[string, LockedPackage]> {
  const parsed: unknown = JSON.parse(readFileSync(resolve(repositoryRoot, 'package-lock.json'), 'utf8'));
  if (!isRecord(parsed) || !isRecord(parsed.packages)) {
    throw new Error('package-lock.json must contain a packages object');
  }

  return Object.entries(parsed.packages).map(([packagePath, entry]) => {
    if (!isRecord(entry)) {
      throw new Error(`package-lock entry ${packagePath} must be an object`);
    }

    return [packagePath, entry];
  });
}

function packageEntries(packageName: string): Array<[string, LockedPackage]> {
  const suffix = `node_modules/${packageName}`;
  return lockedEntries().filter(([packagePath]) => packagePath === suffix || packagePath.endsWith(`/${suffix}`));
}

function parseVersion(packagePath: string, value: unknown): Version {
  if (typeof value !== 'string' || !/^\d+\.\d+\.\d+$/.test(value)) {
    throw new Error(`package-lock entry ${packagePath} has unsupported version metadata`);
  }

  const parts = value.split('.').map(Number);
  if (parts.some((part) => !Number.isSafeInteger(part))) {
    throw new Error(`package-lock entry ${packagePath} has unsupported version metadata`);
  }
  return [parts[0], parts[1], parts[2]];
}

function compareVersions(left: Version, right: Version): number {
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) {
      return left[index] < right[index] ? -1 : 1;
    }
  }

  return 0;
}

function hasVulnerableVersion(entries: Array<[string, LockedPackage]>, minimum: Version, maximum: Version, maximumInclusive: boolean): string[] {
  return entries.flatMap(([packagePath, entry]) => {
    const version = parseVersion(packagePath, entry.version);
    const belowMaximum = maximumInclusive
      ? compareVersions(version, maximum) <= 0
      : compareVersions(version, maximum) < 0;

    return compareVersions(version, minimum) >= 0 && belowMaximum ? [`${packagePath}@${version.join('.')}`] : [];
  });
}

function dependencyStageRuns(): string[] {
  const dockerfile = readFileSync(resolve(repositoryRoot, 'Dockerfile'), 'utf8');
  const dependencyStage = dockerfile.match(/^FROM\s+[^\n]+\s+AS\s+deps\s*$/im);
  if (dependencyStage?.index === undefined) {
    throw new Error('Dockerfile must define a deps stage');
  }

  const afterDependencyStage = dockerfile.slice(dependencyStage.index + dependencyStage[0].length);
  const nextStage = afterDependencyStage.search(/^FROM\s/im);
  const stage = nextStage === -1 ? afterDependencyStage : afterDependencyStage.slice(0, nextStage);
  const runs: string[] = [];
  let command: string | undefined;

  for (const line of stage.split('\n')) {
    if (command !== undefined) {
      command += ` ${line.trim()}`;
      if (!line.trimEnd().endsWith('\\')) {
        runs.push(command.replace(/\\/g, ''));
        command = undefined;
      }
      continue;
    }

    const run = line.match(/^RUN\s+(.+)$/i);
    if (run !== null) {
      command = run[1];
      if (!line.trimEnd().endsWith('\\')) {
        runs.push(command);
        command = undefined;
      }
    }
  }

  return runs;
}

describe('dependency security policy', () => {
  it('rejects every locked minimatch version in GHSA-c859-jr93-m5j4', () => {
    const entries = packageEntries('minimatch');
    expect(entries).not.toHaveLength(0);
    expect(hasVulnerableVersion(entries, [7, 4, 0], [11, 0, 7], true)).toEqual([]);
  });

  it('rejects every locked minimatch version in GHSA-cf2h-pxjq-68xw', () => {
    const entries = packageEntries('minimatch');
    expect(entries).not.toHaveLength(0);
    expect(hasVulnerableVersion(entries, [11, 0, 0], [11, 0, 6], true)).toEqual([]);
  });

  it('rejects every locked glob version in GHSA-qxr8-q827-836c', () => {
    const entries = packageEntries('glob');
    expect(entries).not.toHaveLength(0);
    expect(hasVulnerableVersion(entries, [13, 0, 5], [14, 0, 5], true)).toEqual([]);
  });

  it('rejects every locked minimatch version in GHSA-g3hv-75wg-m249', () => {
    const entries = packageEntries('minimatch');
    expect(entries).not.toHaveLength(0);
    expect(hasVulnerableVersion(entries, [7, 0, 0], [11, 0, 1], false)).toEqual([]);
  });

  it('rejects every locked minimatch version in GHSA-3924-r96c-gp9w', () => {
    const entries = packageEntries('minimatch');
    expect(entries).not.toHaveLength(0);
    expect(hasVulnerableVersion(entries, [11, 0, 6], [11, 0, 9], true)).toEqual([]);
  });

  it('requires registry tarball provenance and canonical SHA512 SRI for every installed dependency', () => {
    const entries = lockedEntries().filter(([packagePath]) => packagePath !== '');
    expect(entries).not.toHaveLength(0);

    for (const [packagePath, entry] of entries) {
      expect([packagePath, entry.link]).toEqual([packagePath, undefined]);
      expect([packagePath, typeof entry.resolved]).toEqual([packagePath, 'string']);
      expect([packagePath, typeof entry.integrity]).toEqual([packagePath, 'string']);

      const resolved = new URL(entry.resolved as string);
      expect([packagePath, resolved.protocol]).toEqual([packagePath, 'https:']);
      expect([packagePath, resolved.hostname]).toEqual([packagePath, 'registry.npmjs.org']);
      expect([packagePath, resolved.username, resolved.password, resolved.port, resolved.search, resolved.hash]).toEqual([packagePath, '', '', '', '', '']);
      expect(resolved.pathname).toMatch(/\.tgz$/);

      const integrity = entry.integrity as string;
      const match = integrity.match(/^sha512-([A-Za-z0-9+/]+={0,2})$/);
      expect({ packagePath, validSRI: match !== null }).toEqual({ packagePath, validSRI: true });
      const encodedDigest = match?.[1] ?? '';
      const digest = Buffer.from(encodedDigest, 'base64');
      expect(digest).toHaveLength(64);
      expect(digest.toString('base64')).toBe(encodedDigest);
    }
  });

  it('requires npm ci in the deps stage to disable lifecycle scripts', () => {
    expect(dependencyStageRuns()).toEqual(['npm ci --ignore-scripts']);
  });
});
