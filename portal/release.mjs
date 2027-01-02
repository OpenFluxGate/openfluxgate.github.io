// Current release versions and installation links shared by the Korean and English guides.
export const coreVersion = '0.7.0';
export const studioVersion = '0.7.1';

const coreRepo = 'https://github.com/OpenFluxGate/fluxgate';
const studioRepo = 'https://github.com/OpenFluxGate/fluxgate-studio';

export const coreRelease = coreRepo + '/releases/tag/v' + coreVersion;
export const coreSource = coreRepo + '/blob/v' + coreVersion;
export const coreTree = coreRepo + '/tree/v' + coreVersion;
export const coreDocs = coreSource + '/docs';
export const coreRaw = 'https://raw.githubusercontent.com/OpenFluxGate/fluxgate/v' + coreVersion;
export const apiDemo = 'https://demo.openfluxgate.org/swagger-ui/index.html';
export const studioDemo = 'https://studio.openfluxgate.org/';
export const studioRelease = studioRepo + '/releases/tag/v' + studioVersion;
export const studioSource = studioRepo + '/blob/v' + studioVersion;
const studioAssets = studioRepo + '/releases/download/v' + studioVersion;
export const studioFiles = {
  api: `${studioAssets}/fluxgate-studio-admin-api-${studioVersion}.zip`,
  ui: `${studioAssets}/fluxgate-studio-ui-${studioVersion}.zip`,
  source: `${studioAssets}/fluxgate-studio-${studioVersion}-source.tar.gz`,
  checksums: `${studioAssets}/SHA256SUMS`,
};
export const composeSetup = `mkdir -p fluxgate-studio-${studioVersion}
tar -xzf fluxgate-studio-${studioVersion}-source.tar.gz -C fluxgate-studio-${studioVersion} --strip-components=1
cd fluxgate-studio-${studioVersion}
docker compose up --build`;
export const mcpCompose = 'docker compose -f docker-compose.yml -f docker-compose.mcp.yml up --build';
export const mcpConnect = `# Claude Code
claude mcp add --transport http --scope user --client-id fluxgate-mcp-client fluxgate http://localhost:8091/mcp
claude mcp login fluxgate

# Codex CLI
codex mcp add fluxgate --url http://localhost:8091/mcp --oauth-client-id fluxgate-mcp-client`;

const central = 'https://repo.maven.apache.org/maven2/io/github/openfluxgate';
const libraries = [
  'fluxgate-core',
  'fluxgate-redis-ratelimiter',
  'fluxgate-mongo-adapter',
  'fluxgate-control-support',
  'fluxgate-spring-boot4-starter',
  'fluxgate-spring-boot3-starter',
  'fluxgate-spring-boot2-starter',
  'fluxgate-testkit',
  'fluxgate-envoy-extauth',
];
export const mavenFiles = [
  ['fluxgate (parent POM)', `${central}/fluxgate/${coreVersion}/fluxgate-${coreVersion}.pom`],
  ...libraries.map(name => [name + ' (JAR)', `${central}/${name}/${coreVersion}/${name}-${coreVersion}.jar`]),
];

export const boot4Maven = `<dependency>
    <groupId>io.github.openfluxgate</groupId>
    <artifactId>fluxgate-spring-boot4-starter</artifactId>
    <version>${coreVersion}</version>
</dependency>`;
export const boot4Gradle = `implementation 'io.github.openfluxgate:fluxgate-spring-boot4-starter:${coreVersion}'`;
export const testkitMaven = `<dependency>
    <groupId>io.github.openfluxgate</groupId>
    <artifactId>fluxgate-testkit</artifactId>
    <version>${coreVersion}</version>
    <scope>test</scope>
</dependency>`;
export const cloneCore = `git clone --branch v${coreVersion} --depth 1 https://github.com/OpenFluxGate/fluxgate.git
cd fluxgate`;
