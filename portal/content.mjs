// New FluxGate content, independent of the inherited template.
import {apiDemo, boot4Gradle, boot4Maven, cloneCore, composeSetup, coreDocs, coreRaw, coreRelease, coreSource,
  coreTree, coreVersion, mavenFiles, mcpCompose, mcpConnect, studioDemo, studioFiles, studioRelease, studioSource,
  testkitMaven} from './release.mjs';

export const pages = [
{"slug": "quickstart", "label": "프롬프트 퀵 가이드", "eyebrow": "ASSISTED SETUP", "title": "프롬프트로 적용을 준비하기", "intro": "코딩 도우미에게 프로젝트의 실제 버전과 설정을 읽게 한 뒤 최소 변경과 검증을 요청합니다. FluxGate 자체의 자연어 설정 기능은 아닙니다.", "sections": [{"title": "사용 전 준비", "list": ["적용할 애플리케이션 저장소를 코딩 도우미에서 엽니다. 현재 실행 모듈과 대상 환경을 지정하세요.", "아래 프롬프트는 검토와 로컬 수정·테스트 요청입니다. 자동 설치나 배포 완료를 보장하지 않습니다.", "신규 도입에는 0.7.0 릴리스의 스타터와 샘플을 사용하세요. 0.5.x에서 올릴 때는 릴리스 노트의 확인 항목을, 0.3.x에서 올릴 때는 공유 Redis 카운터와 MongoDB writer의 전환 계획을 먼저 확인하세요."]}, {"title": "복사해서 사용할 프롬프트", "code": "이 프로젝트에 FluxGate를 안전하게 적용하거나 업데이트해 주세요.\n\n1. 먼저 변경하지 말고 저장소의 README/AGENTS.md와 실제 빌드 설정을 읽어\n   JDK, Spring Boot, FluxGate, Redis 클라이언트의 현재 버전과 실행 모듈을 보고하세요.\n   신규 도입인지, 0.5.x나 0.3.x에서 0.7.0으로 올리는 작업인지 구분하세요.\n2. https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.7.0 에서 릴리스와 좌표를,\n   https://github.com/OpenFluxGate/fluxgate/blob/v0.7.0/docs/release-0.7.0.ko.md 에서 올리는 방법을 확인하세요.\n   앱의 Boot 버전(4.0~4.2, 3.5, 2.7)에 맞는 스타터 하나를 고르고 사용하는 FluxGate 모듈을 모두 0.7.0으로 맞추세요.\n   0.5.x에서 올릴 때는 올리는 방법에 적힌 확인 항목을 이 프로젝트의 설정과 코드에서 점검하세요.\n   0.3.x에서 올릴 때는 Redis 0.3.8 고정도 확인하세요. 기존 writer 중지, 복원 시험,\n   카운터·ACL 전환과 롤백 계획을 마련한 뒤 의존성 변경을 제안하세요.\n3. 신규 통합이면 선택한 발행 버전의 공식 샘플과 소스에서 설정 키·빈·API를\n   확인한 뒤 최소 변경안을 제시하세요. 존재하지 않는 설정을 추측하지 마세요.\n   Boot 2에는 Spring 6를 억지로 혼합하지 말고 잔여 보안 위험을 구분하세요.\n   Boot 2 스타터는 0.8.0에서 없어지므로 Boot 4로 옮길 계획도 함께 보고하세요.\n4. Redis 주소·계정은 기존 환경변수/비밀 관리 체계를 사용하세요.\n   토큰·암호·실제 회원정보를 코드, 로그, 프롬프트에 넣지 마세요.\n   합성 데이터와 격리된 테스트 Redis만 사용하세요.\n5. 서비스별 키 namespace와 TTL을 확인하고 내장 provider에 SCAN 권한이\n   필요한지 점검하세요. KEYS fallback, 전체 공용 Redis 삭제, 운영 ACL 변경,\n   자동 데이터 이관은 하지 마세요.\n6. 실제 설정과 코드에 맞춰 동일 키의 허용·한도 초과·refill 회복·명시적 reset,\n   Redis 오류 시 fail-open/fail-closed 정책을 검증하세요.\n   애플리케이션이 HTTP 통합이라면 기대 429와 실제 응답을 확인하세요.\n7. 수정 diff, 실행한 명령, 통과/실패/미실행 검사, 남은 위험과 롤백 절차를 보고하세요.\n   의존성 검사 실패를 숨기거나 보안 게이트를 낮추지 마세요.\n   별도 승인 없이 커밋 푸시·머지·배포·운영 데이터 변경을 하지 마세요.\n\n판단에 필요한 정보가 코드에서 확인되지 않으면 정확히 어떤 값이 필요한지 질문하세요."}, {"title": "결과를 확인하는 방법", "list": ["최종 의존성 트리에서 선택한 스타터와 사용 중인 FluxGate 모듈이 모두 0.7.0인지 확인합니다. 0.3.7, 0.5.x 또는 Redis 0.3.8 고정이 남아 있는지 확인하세요.", "설정 키·클래스·빈 이름이 실제 선택 버전의 코드에 존재하는지 근거 파일을 받습니다.", "통과한 테스트의 명령·환경과 실행하지 못한 검사를 구분해 받습니다.", "기능 호환성 테스트와 보안 검사 결과를 별도로 확인하고 승인한 배포 경로를 사용합니다."]}, {"title": "관련 문서", "links": [["Maven / Gradle 적용 방법", "/docs/start/"], ["Spring Boot 지원과 보안 경계", "/docs/core/"], ["운영 체크리스트", "/docs/operations/"], ["Core v0.7.0 릴리스", coreRelease]]}]},
{slug:'start', label:'시작하기', eyebrow:'GET STARTED', title:'첫 번째 정책부터, 차근차근.', intro:'설치 명령보다 먼저 사용할 버전과 실행 경로를 선택하세요. 로컬 실험과 운영 적용은 다른 단계입니다.',
agent:{
  title:'AI 에이전트용 Quick Start 프롬프트',
  text:'Spring Boot 4, 3.5, 2.7 MVC\u00a0앱에 FluxGate를 추가하고, Redis나 MongoDB\u00a0없이 GET 엔드포인트 하나의 요청 수를 제한해 아래 결과를 테스트로 확인합니다. Claude\u00a0Code, Codex, Cursor, Gemini\u00a0CLI 같은 에이전트에 붙여\u00a0넣으세요.',
  results:[['1~5번째 요청','200'],['6번째 요청','429'],['2초 뒤','200']],
  skip:'직접 설치하기',
  hint:'붙여 넣기 전에 내용을 읽어 보세요.',
  copy:'프롬프트 복사',
  copied:'복사했습니다. 에이전트에 붙여 넣으세요.',
  failed:'자동으로 복사하지 못했습니다. 프롬프트를 선택해 두었으니 길게 누르거나 Ctrl+C, Mac은 ⌘C로 복사하세요.',
  label:'프롬프트',
  prompt:`이 Spring Boot 프로젝트에 FluxGate ${coreVersion}을 추가하고, 첫 429까지 테스트로 확인해 주세요.

1. 빌드 파일에서 빌드 도구와 Java, Spring Boot 버전을 확인하세요.
2. 아래 문서를 요약이 아니라 원문으로 읽고, 속성과 클래스 이름, 명령은 기억이 아니라 문서에서 가져오세요.
   ${coreRaw}/README.ko.md
   https://openfluxgate.org/docs/start/
3. 버전에 맞는 스타터 하나만 io.github.openfluxgate 그룹의 ${coreVersion}으로 추가하세요.
   Boot 4.0~4.2: fluxgate-spring-boot4-starter
   Boot 3.5: fluxgate-spring-boot3-starter
   Boot 2.7, Java 11 이상: fluxgate-spring-boot2-starter (deprecated)
4. README 빠른 시작의 인메모리 경로 A를 따르되, 필터와 규칙은 새 @Configuration 클래스에 두세요. 운영 프로필이 있으면 이 클래스와 fluxgate 설정이 거기서는 켜지지 않게 하세요.
5. 기존 GET 엔드포인트 하나만(HEAD 포함) 제한하세요. 한도는 README의 1분에 5회가 아니라 IP마다 10초에 5회입니다. GET 엔드포인트가 없으면 README의 /api/hello를 추가하세요.
6. 자동 테스트를 추가하고 전체 테스트를 실행하세요. 1~5번째 요청은 200, 6번째는 429, Retry-After만큼 기다린 뒤에는 다시 200이어야 합니다. 다른 엔드포인트는 제한되지 않아야 합니다.

지킬 것
- 위에 맞는 스타터가 없거나, WebFlux로 실행되는 앱이거나, 이미 FluxGate가 있거나, 문서를 열 수 없으면 바꾸지 말고 멈춰서 알려 주세요.
- Redis, MongoDB 모듈은 FluxGate가 그 저장소를 쓸 때만 같은 버전으로 추가하세요. 이번에는 필요 없습니다.
- 운영 설정, 공유 Redis와 MongoDB, 기존 테스트, 보안 설정은 바꾸지 마세요. 운영 프로필로 앱이나 테스트를 실행하지도 마세요.
- 비밀값은 파일에 쓰거나 출력하지 마세요. 커밋과 push도 하지 마세요.
- 끝나면 제한한 엔드포인트, 바꾼 파일, 테스트 명령과 결과, 확인하지 못한 것을 알려 주세요.
- 이 제한이 운영에도 적용되는지, 운영 전에 정할 것(실제 한도, 프록시 뒤의 클라이언트 IP, 여러 인스턴스)도 알려 주세요.`,
  more:['에이전트가 끝내면 변경 내용을 검토하고 직접 커밋하세요. 이미 FluxGate를 쓰고 있다면','프롬프트 퀵 가이드','를 보세요.']
},
sections:[
{title:'01. 버전 확인', text:'FluxGate Core v0.7.0은 GitHub와 Maven Central에 발행됐습니다. groupId는 io.github.openfluxgate입니다. 0.5.x에서는 확인할 항목을 점검한 뒤 인스턴스를 차례로 재시작하면 됩니다. 0.3.x에서 올릴 때는 기존 writer와 Redis 카운터 전환을 먼저 계획하세요.', links:[['Core v0.7.0 릴리스',coreRelease],['0.7.0 파일 목록','/docs/releases/'],['이전 버전에서 올리기','/docs/upgrade/']]},
{title:'02. 실행 경로 선택', text:'Spring 앱에는 사용하는 Boot 버전에 맞는 스타터 하나를 추가합니다. 프록시에서 요청을 제한하려면 Envoy 외부 인가 서비스를, 정책을 관리하려면 Studio UI와 Admin API를 사용하세요.',links:[['Core / Spring','/docs/core/'],['Envoy','/docs/envoy/'],['Studio 설치 및 데모','/docs/studio/']]},
{
  title:'Maven으로 Spring Boot 스타터 설치',
  text:'Boot 4와 Java 17 이상을 사용하는 앱은 pom.xml의 dependencies에 아래 코드를 추가하세요. Boot 3.5에서는 artifactId를 fluxgate-spring-boot3-starter로, Boot 2.7과 Java 11 이상에서는 fluxgate-spring-boot2-starter로 바꾸고 버전은 0.7.0으로 유지하세요. Boot 2 스타터는 지원 종료 예정이며 0.8.0에서 없어집니다.',
  list:['Redis 카운터나 MongoDB 규칙 저장소를 사용하면 fluxgate-redis-ratelimiter나 fluxgate-mongo-adapter도 0.7.0으로 선언하세요. 스타터가 함께 가져오지 않습니다.', 'Boot 2.7에서 fluxgate-mongo-adapter를 쓸 때는 MongoDB 드라이버도 5.2.1 이상으로 올려야 앱이 시작합니다.'],
  code:boot4Maven,
  links:[['Boot 2.7의 MongoDB 드라이버 설정 (영문)',coreSource+'/fluxgate-spring-boot2-starter/README.md#mongodb-driver']]
},
{
  title:'Gradle로 Spring Boot 스타터 설치',
  text:'Gradle Groovy DSL에서는 dependencies 블록에 다음 줄을 추가하세요. Boot 3.5와 2.7에서는 Maven과 같이 스타터 이름을 바꾸세요. Redis 카운터나 MongoDB 규칙 저장소를 사용하면 fluxgate-redis-ratelimiter나 fluxgate-mongo-adapter도 0.7.0으로 선언하세요. Boot 2.7에서 fluxgate-mongo-adapter를 쓸 때는 MongoDB 드라이버도 5.2.1 이상이어야 합니다.',
  code:boot4Gradle
},
{title:'해결된 의존성 확인',text:'애플리케이션의 실행 모듈에서 사용하는 빌드 도구의 명령을 실행하세요. 선택한 스타터와 사용하는 FluxGate 모듈이 모두 0.7.0인지 확인하고, 0.5.x나 Redis 0.3.8로 고정한 선언과 버전 잠금도 점검하세요. 0.5.x와 0.7.0 모듈을 섞으면 앱이 시작하지 않거나 제한이 동작하지 않을 수 있습니다.',code:"# Maven\nmvn dependency:tree '-Dincludes=io.github.openfluxgate:*'\n\n# Gradle\n./gradlew dependencyInsight --dependency fluxgate-core --configuration runtimeClasspath"},
{title:'이전 버전을 쓰는 앱',text:'0.5.x에서는 확인할 항목을 점검하고 사용하는 FluxGate 모듈을 한 번에 0.7.0으로 올리세요. 0.3.x에서는 공유 quota의 기존 writer를 중지하고 복원·전환 절차를 검증한 뒤 올리세요. v0.3.8은 0.3.7의 Redis 모듈만 갱신한 이전 릴리스이며, 보안 수정은 이제 0.7.x에만 제공합니다.',links:[['0.7.0으로 올리기','/docs/upgrade/'],['Redis 전용 v0.3.8 패치','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.3.8']]},
{title:'03. 릴리스 소스와 샘플 확인',text:'태그를 지정해 예제와 설정을 설치한 버전에 맞추세요.',code:cloneCore,links:[['v0.7.0 릴리스 안내',coreDocs+'/release-0.7.0.ko.md']]},
{title:'04. 첫 429를 검증하는 순서',text:'격리된 로컬 Redis와 합성 정책으로 허용 요청, 한도 초과, refill 이후 회복을 확인하세요. 요청마다 같은 scope/key를 사용해야 동일 카운터를 검사할 수 있습니다. 한도·시간창·테스트 요청 수를 명시하고, 429가 아닌 5xx는 성공으로 처리하지 마세요. 인메모리와 Redis로 429를 확인하는 예제는 v0.7.0 README의 빠른 시작에 있습니다.',links:[['v0.7.0 README의 빠른 시작',coreSource+'/README.ko.md#빠른-시작'],['실패 동작과 체크리스트','/docs/operations/']]},
{
  title:'애플리케이션 테스트에 fluxgate-testkit 사용',
  text:'fluxgate-testkit은 0.7.0부터 쓸 수 있습니다. 인메모리 핸들러, 규칙 빌더, JUnit 5 확장, HTTP 헤더 어서션, 일부러 실패하는 핸들러를 제공하며 Redis와 MongoDB, Spring이 없어도 동작합니다. JUnit과 AssertJ는 프로젝트에서 선언하세요. Maven Central에 함께 보이는 0.1.0과 0.1.1은 빈 JAR이므로 쓰지 마세요.',
  code:testkitMaven,
  links:[['testkit 사용 방법 (영문)',coreSource+'/fluxgate-testkit/README.md']]
}
]},
{slug:'core',label:'Core / Spring',eyebrow:'APPLICATION INTEGRATION',title:'애플리케이션 가까이에서 제어.',intro:'규칙, 키, 카운터의 역할을 나누면 요청 제한의 동작을 이해하기 쉬워집니다.',sections:[
{title:'정책과 상태를 분리',text:'Core는 요청과 규칙을 평가하는 기본 모델을 제공합니다. Redis 통합은 분산 카운터를, MongoDB 어댑터는 동적 규칙 저장을 담당합니다. 저장소마다 다른 역할과 장애 영향을 가진다는 점을 구성에 반영하세요.'},
{title:'어떤 요청을 같은 버킷에 넣을까요?',text:'GLOBAL, PER_IP, PER_USER, PER_API_KEY, CUSTOM 다섯 가지 scope에 따라 키를 선택합니다. 사용자·테넌트 식별자는 신뢰할 수 있는 인증 결과에서 가져오세요. 클라이언트가 임의로 보낸 X-User-Id나 forwarded header를 검증 없이 신뢰하면 제한을 우회할 수 있습니다.'},
{
  title:'Spring Boot 지원 상태',
  text:'0.7.0은 Spring Boot 버전마다 스타터를 따로 제공합니다. 앱에 맞는 스타터를 하나만 넣고, 릴리스의 Spring 의존성 안내와 실제 앱의 런타임 의존성을 함께 확인하세요.',
  list:['Boot 4.0, 4.1, 4.2: fluxgate-spring-boot4-starter. Java 17 이상, jakarta.servlet. 0.7.0에서 처음 배포했습니다.', 'Boot 3.5: fluxgate-spring-boot3-starter. Java 17 이상, jakarta.servlet. Spring의 오픈소스 지원은 2026년 6월 30일에 끝났습니다.', 'Boot 2.7: fluxgate-spring-boot2-starter. Java 11 이상, javax.servlet. 지원 종료 예정이며 0.8.0에서 없어집니다.', 'Spring 없이 쓰는 Core, Redis와 MongoDB 어댑터, testkit은 Java 11 이상, Envoy 외부 인가 서비스는 Java 17 이상에서 동작합니다. 0.8.0부터는 모든 모듈에 Java 17이 필요합니다.'],
  links:[['버전별 상태','/docs/releases/'],['0.7.0 지원 표 (영문)',coreSource+'/GOVERNANCE.md#supported-spring-boot-and-java-matrix'],['Spring 의존성 안내',coreDocs+'/release-0.5.0-readiness.ko.md#spring-의존성-안내']]
},
{
  title:'신규 통합에 Boot 4를 권장하는 이유',
  text:'Spring이 오픈소스로 계속 지원하는 것은 Boot 4뿐입니다. Boot 2.7과 3.5에는 공개 보안 수정이 더 나오지 않으며, 수정이 없는 심각한 보안 권고가 남아 있습니다. Boot 4.0의 지원도 2026년 말에 끝나므로 새 애플리케이션은 4.1이나 4.2로 시작하세요. 다만 Boot 4를 쓴다는 사실이 취약점 부재를 보장하지는 않으므로, 선택한 정확한 버전의 유지보수 상태와 전체 의존성을 별도로 확인해야 합니다.',
  links:[['Boot 4 스타터 안내',coreSource+'/fluxgate-spring-boot4-starter/README.ko.md'],['Spring 공식: Boot 지원 일정','https://spring.io/projects/spring-boot#support'],['공개 수정이 없는 Spring 보안 권고 (영문)',coreSource+'/SECURITY.md#supported-versions']]
},
{
  title:'Boot 2.7에 머물 때 알아 둘 것',
  text:'0.7.0의 Boot 2 스타터는 계속 쓸 수 있지만 지원 종료 예정이며 0.8.0에서 없어집니다. 0.7.0이 나온 뒤 최소 90일 동안 0.7.x에 FluxGate 자체 코드의 수정을 제공합니다. 호환성 지원은 업스트림 보안지원 연장이나 CVE 해결이 아닙니다. Spring Web의 CVE-2016-1000027 / GHSA-4wrc-f8pq-fpqp는 HTTP Invoker로 신뢰할 수 없는 Java 객체를 역직렬화할 때의 위험입니다. Broadcom은 미사용 앱의 탐지가 오탐일 수 있다고 설명하지만 Spring 5.3.x에 이 문제의 backport 코드 패치는 없다고 명시합니다. 소비자 앱의 실제 노출 검토 없이 일괄적으로 안전하다고 판정하거나 스캐너를 무시하지 않습니다.',
  links:[['Boot 2 스타터 종료 일정과 옮기는 방법 (영문)',coreSource+'/fluxgate-spring-boot2-starter/README.md#deprecated-in-070'],['Spring 공식: Boot 2 OSS 지원 종료','https://spring.io/blog/2023/11/23/spring-boot-2-7-18-available-now/'],['공식 설명과 노출 평가 지침','https://knowledge.broadcom.com/external/article/457652/clarification-cve20161000027-as-a-false.html']]
},
{"title":"다른 제품은 어떻게 대응했나요?","list":["Atlassian Bitbucket: 해당 클래스 미사용을 확인하고 Spring 포크에서 remoting 패키지를 제거했습니다. 그 패키지를 쓰는 플러그인은 수정이 필요하다고 안내했습니다.","WSO2: 공식 공지에 나열된 제품에 Spring 5.3.31~5.3.39의 수정 포크를 포함하고 취약 클래스를 제거했습니다. 원본 Spring 5.3.39의 무해성을 의미하지 않습니다.","IBM OpenPages: 사용하지 않는 문제 코드를 제거한 별도 spring-web JAR를 제품에 포함하고 업데이트를 권고했습니다. 원본 JAR의 버전명만 바꾼 해결책이 아닙니다."],"links":[["Atlassian 공식 릴리스 노트","https://confluence.atlassian.com/bitbucketserver/bitbucket-data-center-9-0-release-notes-1369277827.html"],["WSO2 공식 CVE 설명","https://security.docs.wso2.com/en/latest/security-announcements/cve-justifications/2025/CVE-2016-1000027/"],["IBM 공식 보안 공지","https://www.ibm.com/support/pages/security-bulletin-ibm-openpages-ibm-cloud-pak-data-vulnerable-spring-web-unsafe-deserialization-cve-2016-1000027-0"]]},
{"title":"FluxGate가 벤더 포크를 자동으로 넣지 않는 이유","text":"완제품 벤더와 달리 FluxGate는 소비자 애플리케이션 전체의 Spring 의존성과 사용 기능을 통제하지 못합니다. 임의로 Spring을 교체하거나 클래스를 제거하면 다른 기능과 모듈 정합성, 지원 계약에 영향을 줄 수 있습니다. HeroDevs NES에는 HTTP Invoker를 제외하는 no-remoting classifier 선택지가 있지만 기본 JAR는 호환성을 위해 해당 기능을 유지합니다. 계약·비용·라이선스/재배포 권리, 전체 앱의 의존성 정합성과 기능 검증이 필요한 별도 선택지이며 FluxGate에 적용 또는 검증 완료한 구성은 아닙니다. Boot 2에 Spring 6만 강제로 덮어쓰는 방식도 안내하지 않습니다.","links":[["HeroDevs 공식: no-remoting 선택지","https://docs.herodevs.com/spring/additional-info/cve-2016-1000027"],["FluxGate 0.7.x의 지원 범위 (영문)",coreSource+"/SECURITY.md#support-scope-of-07x"]]},
{"title":"소비자 보안 검토 체크리스트","list":["실제 실행 앱의 Boot/Spring 버전·전체 전이 의존성과 활성 프로파일을 기록합니다.","HttpInvokerServiceExporter 계열 및 사용자 정의 Java 역직렬화 코드가 실제로 등록·노출되는지 확인합니다. Java/XML 설정, Servlet, 부모·자식 컨텍스트와 동적 등록도 포함합니다.","미사용 HTTP Invoker endpoint를 제거하고 신뢰할 수 없는 입력이 역직렬화 경로에 도달하지 않도록 합니다. 인증이나 사내망만으로 안전을 단정하지 않습니다.","새 의존성이나 설정 변경 뒤 기능·기동·보안 검사를 다시 실행합니다. 한 CVE의 노출 검토는 다른 취약점까지 해결했다는 뜻이 아닙니다.","검토 책임자·근거·잔여 위험·재검토일을 남깁니다. 문서화나 제한된 테스트 통과는 보안 게이트 통과 또는 배포 승인이 아닙니다."]},
{title:'정책 변경 시 카운터 동작',text:'0.7.0은 기본적으로 LEGACY_RESET을 사용합니다. PUBLISHED_EPOCH를 구성한 경우 일반 정책 발행은 사용한 quota를 보존하고 명시적인 reset은 새 epoch를 시작합니다.',links:[['설정 조건과 동작','/docs/operations/']]},
{
  title: '0.7.0 서블릿 스타터 선택 및 필터 활성화',
  text: '스타터를 빌드한 조합은 Boot 4.0.10·Java 17·jakarta.servlet(fluxgate-spring-boot4-starter), Boot 3.5.16·Java 17·jakarta.servlet(fluxgate-spring-boot3-starter), Boot 2.7.18·Java 11·javax.servlet(fluxgate-spring-boot2-starter)입니다. Boot 4 스타터는 4.1.3과 4.2.0에서도 시험했습니다. 앱에 맞는 스타터 하나를 선택하고 사용하는 FluxGate 모듈을 모두 0.7.0으로 맞추세요.',
  list: ['규칙은 YAML의 fluxgate.ratelimit.rule-sets, MongoDB, RateLimitRuleSetProvider 빈 가운데 하나로 제공하세요. 기본 핸들러는 스타터가 연결합니다. 설정 클래스에 @EnableFluxgateFilter를 추가하고 fluxgate.ratelimit.default-rule-set-id에 규칙 세트의 ID(예: api-limits)를 지정하면 서블릿 앱에서 필터가 등록됩니다.', '대상 프로파일로 앱을 기동해 fluxgateRateLimitFilter 등록을 확인하세요. HTTP 429를 확인하려면 해당 경로에 일치하는 규칙에 REJECT_REQUEST를 설정하고 기본 응답 작성기를 사용하세요. 같은 시험 식별자로 할당량이 소진될 때까지 요청해 허용·차단 응답을 기록하세요. WAIT_FOR_REFILL은 대기 후 요청을 허용할 수 있습니다. 별도 실행에서 fluxgate.ratelimit.enabled=false로 바꿔 필터 등록이 사라지는지도 확인하세요.'],
  links: [['v0.7.0 서블릿 필터 샘플', coreTree+'/fluxgate-samples/fluxgate-sample-filter']]
}
]},
{slug:'envoy',label:'Envoy',eyebrow:'AT THE EDGE',title:'프록시 경계에서도 같은 질문.',intro:'어떤 요청을 제한하고, 판정 서비스가 실패하면 무엇을 할지 먼저 결정합니다.',sections:[
{title:'Envoy 외부 인가 서비스',text:'Envoy Gateway가 fluxgate-envoy-extauth의 /authz에 허용 여부를 묻습니다. 인가 서비스는 MongoDB의 발행된 정책과 Redis의 공유 카운터를 조회합니다. 백엔드에 Java 스타터를 추가하지 않고도 이 경로를 사용할 수 있습니다.',links:[['v0.7.0 Envoy 설치 및 로컬 검증',coreDocs+'/ko/guides/envoy-local-testing.ko.md'],['Maven Central JAR 목록','/docs/releases/']]},
{title:'애플리케이션 제한과 중복 적용',text:'프록시와 애플리케이션이 동일 요청에 두 번 토큰을 소비하지 않는지 확인하세요. 의도한 계층별 제한이면 키와 정책 소유권을 구분하고, 각 계층의 거절 원인을 관측 가능하게 만드세요.'},
{title:'배포 전 검증',text:'허용, 과다 요청, 판정 서버 timeout, Redis 단절, identity 누락을 별도 테스트합니다. 0.7.0 소스의 실제 통합 범위와 릴리스 노트를 확인한 후 고정된 버전으로 검증하세요.',links:[['v0.7.0 구현 확인',coreTree+'/fluxgate-envoy-extauth'],['운영 체크리스트','/docs/operations/']]}
]},
{slug:'studio',label:'Studio',eyebrow:'CONTROL PLANE',title:'정책을 보고, 변경을 이해하세요.',intro:'Studio는 규칙 관리와 관찰을 위한 UI/API입니다. 관리 화면의 성공과 데이터 경로의 성공은 따로 확인해야 합니다.',sections:[
{
  title:'Studio 0.7.1 설치 파일',
  text:'직접 호스팅하려면 같은 릴리스의 Admin API와 웹 UI를 한 쌍으로 설치하세요. Java 21과 Node.js 22를 사용하고, UI 서비스에는 Admin API의 주소를 ADMIN_API_URL로 지정합니다. 릴리스 페이지에 미리 빌드한 두 ZIP의 압축 해제·검증 절차가 있습니다. ZIP 두 개와 소스 압축 파일, SHA256SUMS를 같은 디렉터리에 받으면 아래 명령으로 세 파일을 확인할 수 있습니다.',
  code:'shasum -a 256 -c SHA256SUMS',
  links:[['Admin API (ZIP)',studioFiles.api],['웹 UI (ZIP)',studioFiles.ui],['설치 소스 (tar.gz)',studioFiles.source],['SHA256SUMS',studioFiles.checksums],['Studio v0.7.1 릴리스 및 설치 절차',studioRelease],['API·UI 배치와 복구',studioSource+'/deploy/candidate/README.ko.md']]
},
{
  title:'ZIP으로 설치할 때 준비할 것',
  list:['MongoDB 6.0 이상, Redis, Keycloak을 직접 준비하세요.', 'Admin API에 STUDIO_LIVE_FINGERPRINT_SECRET(32자 이상)과 FLUXGATE_CONTROL_SECRET을 지정하세요. 하나라도 없으면 시작하지 않습니다. FLUXGATE_CONTROL_SECRET은 서비스의 fluxgate.reload.pubsub.secret과 같은 값입니다.', 'Keycloak의 UI 클라이언트에 fluxgate-studio-admin-api를 audience로 넣는 매퍼를 추가하세요. 없으면 모든 요청이 401로 거부됩니다.'],
  links:[['운영 전 확인 목록 (영문)',studioSource+'/README.md#production-checklist']]
},
{
  title:'0.6.1 이하의 UI ZIP을 쓰고 있다면',
  text:'0.5.0부터 0.6.1까지의 UI ZIP에는 빌드할 때 넣은 외부 Admin API 주소가 들어 있습니다. 이 UI를 ADMIN_API_URL 없이 실행하면, 로그인한 사용자의 접근 토큰이 담긴 요청이 암호화되지 않은 HTTP로 그 주소에 갑니다. 0.7.1로 올리거나 UI 서비스에 ADMIN_API_URL을 지정하세요. 소스로 직접 빌드했거나 Compose로 실행한 UI는 해당하지 않습니다.',
  links:[['Studio 0.7.0 릴리스 노트',studioSource+'/docs/releases/0.7.0.ko.md'],['Studio 올리기','/docs/upgrade/']]
},
{
  title:'Docker Compose로 로컬에서 시작',
  text:'BuildKit과 Docker Compose 2.17 이상을 준비하세요. 호스트의 hosts 파일에 127.0.0.1 keycloak을 추가해 브라우저와 컨테이너가 같은 로그인 주소를 사용하게 합니다. 설치 소스를 받은 디렉터리에서 다음 명령을 실행한 뒤 http://localhost:3000을 여세요. 이 스택의 포트는 같은 네트워크의 다른 컴퓨터에도 열리고 계정은 공개된 예제 값이므로, 믿을 수 있는 네트워크에서만 실행하세요. 외부에 제공할 때는 전용 계정, HTTPS, 운영 인증 설정을 적용하세요.',
  code:composeSetup,
  links:[['0.7.1 한국어 설치 안내',studioSource+'/README.ko.md#빠른-시작']]
},
{
  title:'공개 데모',
  text:'공개 데모는 데이터를 마스킹해서 보여 주는 별도 서비스입니다. 릴리스와 따로 운영하므로 Studio 0.7.1과 화면이나 기능이 다를 수 있습니다. Studio 0.7.1을 설치하려면 위 릴리스 파일을 사용하세요. 요청 제한 API 데모에서는 Swagger UI를 볼 수 있습니다.',
  links:[['Studio 마스킹 데모 (HTTPS)',studioDemo],['요청 제한 API · Swagger UI (HTTPS)',apiDemo]]
},
{title:'Audit TTL은 보존정책입니다',text:'audit 인덱스는 자동 생성을 켰을 때 생성됩니다. STUDIO_AUDIT_CREATE_INDEXES=false는 기존 TTL 인덱스를 제거하거나 만료 삭제를 중단하지 않습니다. 기존 expireAfterSeconds와 데이터 보존 승인을 먼저 확인하세요.'},
{title:'정책 편집 시 확인',text:'빈 attributes 편집, tags 빈 배열, ACL 필드, ruleSetId와 id 조합을 포함하여 저장 전후 데이터를 비교하세요. 구버전 writer와 공유 DB를 쓰면 새 필드가 사라질 수 있습니다. UI 성공 알림만으로 호환성을 판단하지 마세요.',links:[['업그레이드 위험','/docs/upgrade/']]},
{title:'관리 인터페이스 보호',text:'Studio를 인터넷에 그대로 노출하지 마세요. 인증·접근제어·TLS·비밀값 관리 및 감사 로그 접근 정책은 실제 배포 환경에서 별도로 검증해야 합니다. 이 문서는 보안 인증을 제공하지 않습니다.'},
{title:'AI 앱 연결 (MCP)',text:'소스 압축 파일에 들어 있는 MCP 서버를 함께 실행하면 Claude Code, Codex 같은 AI 앱이 규칙과 트래픽을 읽을 수 있습니다. 0.7.1부터는 앱이 규칙 변경을 준비하고, 관리자가 콘솔에서 확인한 뒤 저장합니다.',links:[['MCP 서버 안내','/docs/mcp/']]}
]},
{
  slug:'mcp', label:'AI 앱 연결 (MCP)', eyebrow:'STUDIO MCP SERVER', title:'AI 앱 연결 (MCP)',
  intro:'Studio와 함께 MCP 서버를 실행하면 Claude Code, Codex 같은 AI 앱이 규칙, 게시된 정책, 트래픽 집계를 읽을 수 있습니다. 읽기 도구는 Studio 0.7.0부터, 규칙 변경을 준비하는 도구는 0.7.1부터 제공합니다. MCP 서버는 아무것도 저장하지 않습니다. 준비된 변경은 관리자가 콘솔에서 확인하고 저장합니다.',
  sections:[
    {title:'AI 앱에 물어볼 수 있는 것',text:'"지난 1시간 동안 요청을 가장 많이 막은 규칙 묶음은?"처럼 물어보면 앱이 알맞은 도구를 고릅니다. 한 번에 볼 수 있는 기간은 최대 24시간입니다.',list:['규칙: 저장된 규칙 목록과 상세, 한꺼번에 몰린 요청이 규칙을 통과할지 계산한 결과', '트래픽: 규칙 묶음별 판정 건수, 시간대별 허용과 차단 건수, 많이 차단된 대상. 대상은 식별자 대신 지문으로 표시합니다.', '게시된 정책: 가장 최근에 게시된 정책과 게시 이력'],links:[['도구 목록과 읽는 방법',studioSource+'/fluxgate-studio-mcp/README.ko.md#ai-앱에-물어볼-수-있는-것']]},
    {title:'규칙 변경은 관리자가 저장합니다',text:'STUDIO_CONSOLE_URL을 지정하면 앱에 한도 변경이나 새 규칙을 부탁할 수 있습니다. 앱은 저장하지 못하고, 바꿀 내용이 담긴 콘솔 주소를 답합니다. 관리자가 그 주소를 열어 지금 값과 바뀔 값을 확인하고 저장합니다. 이렇게 저장한 변경은 활동 기록에 표시됩니다. 규칙 삭제와 정책 게시는 부탁할 수 없습니다.',list:['Studio에 먼저 로그인한 뒤에 주소를 여세요. 앞부분이 콘솔 주소와 다르면 로그인하지 말고 닫으세요.', '이런 주소는 누구나 만들 수 있습니다. 바뀔 값을 끝까지 읽은 뒤에 저장하세요.', 'AI 앱에 관리자의 토큰을 주지 마세요. 토큰이 있으면 앱이 확인 없이 Admin API에 규칙을 저장할 수 있습니다.'],links:[['규칙 바꾸기',studioSource+'/fluxgate-studio-mcp/README.ko.md#규칙-바꾸기']]},
    {title:'접근 권한과 데이터',list:['사용자는 자신의 Studio 계정으로 로그인합니다. 관리자도 이 서버에서는 조회자 권한으로 읽습니다.', '서비스를 호출한 사람의 이름, 사용자 ID, 키, IP 주소와 허용·차단 목록은 돌려주지 않습니다.', '돌려준 규칙과 트래픽 집계는 AI 앱으로 가고, 앱은 대개 이를 AI 모델을 운영하는 회사로 보냅니다. 그래도 되는지 먼저 확인하세요.', '규칙 이름, 한도 이름, 태그는 적힌 그대로 돌려주고, 앱이 요청하면 규칙의 속성도 돌려줍니다. 여기에 연락처나 비밀값을 적지 마세요.'],links:[['접근 제한',studioSource+'/fluxgate-studio-mcp/README.ko.md#접근-제한']]},
    {title:'내 컴퓨터에서 실행',text:'설치 소스의 디렉터리에서 Compose 파일 두 개를 함께 지정합니다. hosts 파일에는 127.0.0.1 keycloak keycloak.localhost studio.localhost를 적고 8091 포트를 비워 두세요. Studio는 http://studio.localhost:3000에서 열립니다. 멈출 때도 두 파일을 모두 지정합니다. MCP 서버를 뺀 나머지 포트는 같은 네트워크의 다른 컴퓨터에도 열리고 계정은 공개된 예제 값이므로, 믿을 수 있는 네트워크에서만 실행하세요.',code:mcpCompose,links:[['Studio 설치 파일','/docs/studio/'],['실행하고 물어보기까지',studioSource+'/fluxgate-studio-mcp/README.ko.md#내-컴퓨터에서-실행']]},
    {title:'Claude Code와 Codex 연결',text:'내 컴퓨터에서 실행한 서버에 연결하는 명령입니다. 직접 설치한 서버라면 주소를 STUDIO_MCP_PUBLIC_URL에 지정한 값으로 바꾸세요. 브라우저가 열리면 Studio 계정으로 로그인합니다. claude mcp login은 Claude Code 2.1.186부터 쓸 수 있습니다.',code:mcpConnect,links:[['다른 앱 연결과 연결 해제',studioSource+'/fluxgate-studio-mcp/README.ko.md#ai-앱-연결']]},
    {title:'운영 중인 환경에 추가',text:'Keycloak 26.2 이상과 HTTPS를 제공하는 리버스 프록시가 필요합니다. MCP 서버의 이미지는 소스 압축 파일의 fluxgate-studio-mcp 폴더에서 빌드합니다. 규칙 변경까지 쓰려면 Admin API, UI, MCP 서버를 이 순서로 0.7.1 이상으로 올린 뒤 STUDIO_CONSOLE_URL을 UI, MCP 서버 순서로 지정하세요. 지정하지 않으면 서버는 읽기만 합니다.',links:[['운영 중인 환경에 추가하는 순서',studioSource+'/fluxgate-studio-mcp/README.ko.md#운영-중인-환경에-추가'],['MCP 서버 운영',studioSource+'/docs/operations/studio-mcp.ko.md']]}
  ]
},
{slug:'operations',label:'운영',eyebrow:'OPERATE DELIBERATELY',title:'실패할 때의 동작까지 설계.',intro:'정상 응답보다 장애 경로와 복구 절차가 운영 품질을 결정합니다.',sections:[
{title:'장애 모드를 명시',text:'Redis 지연·연결 실패, MongoDB 조회 실패, 정책 누락, 관리 API 장애를 각각 테스트하세요. fail-open이면 장애 동안 요청이 제한 없이 통과하고, 기본값인 fail-closed이면 요청을 503으로 거부합니다. 어느 쪽도 모든 서비스의 정답은 아닙니다.'},
{title:'공용 Redis 사용과 SCAN 비용',text:'전용 Redis가 필수는 아닙니다. 공용 Redis에서는 키 namespace, ACL, TTL, 메모리·연결 예산을 분리하고 서비스 간 영향을 측정하세요. 0.3.8의 SCAN은 KEYS의 장시간 blocking을 줄이는 변경이지 전체 키 탐색 비용을 없애는 변경이 아닙니다. 여러 Pod가 같은 초기화를 수행하면 중복 탐색이 늘고 Pub/Sub 수신 경로의 동기 탐색은 후속 알림을 지연시킬 수 있습니다. 규칙 변경이 드물어도 대규모 키 공간에서 부하를 검증하세요.'},
{title:'정책 갱신과 카운터',text:'기본 모드는 LEGACY_RESET입니다. 모든 writer가 준비되고 발행된 정책을 읽는 provider 계약을 충족하면 PUBLISHED_EPOCH를 선택할 수 있습니다. 이 모드에서 일반 정책 발행은 카운터를 보존하고 명시적 reset은 새 epoch를 사용합니다. 이전 키는 TTL에 따라 만료됩니다. 서비스별 지연과 공유 Redis 부하는 직접 측정하세요.',links:[['설정 조건과 동작 (영문)',coreDocs+'/operations/shared-redis-published-epochs.md']]},
{title:'배포 전 체크리스트',list:['실행 중인 버전과 아티팩트 checksum 기록','백업 생성뿐 아니라 복원 가능 여부 확인','현재 인덱스·TTL·DB writer 목록 확인','health check와 실제 제한 요청을 함께 검증','이전 아티팩트 및 설정을 보존하고 복귀 절차 리허설','SSH·포트·ExecStart·권한을 실제 대상에서 확인']},
{title:'데이터 보존',text:'롤백용 바이너리만 남긴다고 데이터가 복원되지는 않습니다. 새 버전이 변경한 필드나 인덱스는 이전 버전과 호환되지 않을 수 있습니다. 삭제된 TTL 데이터와 구버전 writer가 제거한 ACL은 코드 롤백으로 되살아나지 않습니다.',links:[['업그레이드 및 롤백','/docs/upgrade/']]},
{title:'관측',text:'허용/거절 수, 판정 latency, 백엔드 오류, 정책 버전 및 reset 이력을 함께 보세요. 지표 라벨에 원문 API key나 무제한 사용자 식별자를 넣지 마세요. 벤치마크 수치는 환경·부하·버전이 명시되지 않으면 운영 용량 근거가 아닙니다.'}
]},
{slug:'upgrade',label:'업그레이드 / 롤백',eyebrow:'DATA COMPATIBILITY',title:'업그레이드 전에, writer부터 확인.',intro:'0.5.x에서는 확인할 항목을 점검한 뒤 인스턴스를 차례로 재시작하면 됩니다. 0.3.x에서는 Redis 키 형식이 달라졌으므로 점검 시간을 잡고 writer부터 확인하세요.',sections:[
{
  title:'0.5.x에서 0.7.0으로 올리기',
  text:'앱에 넣은 FluxGate 모듈을 한 번에 모두 0.7.0으로 올리고 인스턴스를 차례로 재시작하세요. 공개 API와 설정 속성, Redis와 MongoDB의 데이터가 그대로라서 두 버전을 함께 실행해도 됩니다. 올리기 전에 다음을 확인하세요.',
  list:['fluxgate.ratelimit.identity.api-key-header로 바꾼 헤더는 더 이상 요청 컨텍스트에 들어가지 않습니다. 이 헤더를 매처 조건에 쓰는 규칙은 적용되지 않고, 직접 만든 KeyResolver도 이 헤더를 찾지 못합니다. 변경 기록의 Security 항목에 적힌 대로 바꾸세요.', '/*나 /로 끝나는 패턴은 끝에 슬래시가 붙은 경로에도 적용됩니다. /files/*가 /files/도 제한하므로 이런 패턴의 제한 값을 확인하세요.', 'Envoy 인가 서비스는 route의 host에 포트가 있으면 시작하지 않습니다. /api/my%20file처럼 인코딩한 제외 패턴에는 /api/my file도 함께 적으세요.', '0.5.0에서 올린다면 변경 기록의 0.5.1 항목 맨 위에 있는 세 가지도 확인하세요. 명령을 하나씩 허용한 Redis 사용자에게 +del이 필요한 것이 그중 하나입니다.'],
  links:[['올리는 방법',coreDocs+'/release-0.7.0.ko.md#올리는-방법'],['변경 기록 (영문)',coreSource+'/CHANGELOG.md']]
},
{
  title:'0.7.0에만 있는 보안 수정',
  text:'0.7.0에는 0.5.1에 없는 보안 수정이 아홉 가지 있고, 0.5.x에는 더 이상 수정을 내지 않습니다. 요청 경로를 다르게 써서 제한을 피할 수 있던 문제도 그중 하나입니다. 0.3.7 이하 버전과 Redis 모듈 0.3.8은 시작할 때마다 Redis 비밀번호 전체를 로그에 남깁니다. 주소에 사용자 이름이 있고 Control Support를 쓰지 않을 때만 예외입니다. 이 버전에서 올린다면 옛 로그 파일을 지우고 비밀번호를 바꾸세요.',
  links:[['보안 수정 목록',coreDocs+'/release-0.7.0.ko.md#보안-수정']]
},
{
  title:'0.3.x에서 0.7.0으로 올리기',
  text:'0.5.0에서 Redis 키 형식이 바뀌었으므로 점검 시간을 잡으세요. 0.5.0 릴리스 노트와 마이그레이션 안내의 체크리스트를 따르되 버전은 0.7.0으로 맞춥니다. 아래의 writer, 인덱스, 카운터 항목도 함께 확인하세요.',
  list:['규칙을 MongoDB에 둔 앱은 컬렉션에 새 고유 인덱스를 만들기 전에는 시작하지 않습니다. 예전 unique id_1 인덱스가 남아 있어도 시작하지 않으므로 아래의 "중복 ID와 인덱스"도 확인하세요.', 'X-User-Id와 X-API-Key 헤더는 기본 설정에서 더 이상 신원으로 쓰이지 않습니다. 그래서 사용자별·API 키별 제한이 IP별 제한이 됩니다.', 'Redis가 멈춘 동안 제한 대상 요청은 통과하지 않고 503을 받습니다.'],
  links:[['0.5.0 릴리스 노트: 0.3.x에서 올릴 때',coreDocs+'/release-0.5.0.ko.md#03x에서-올릴-때'],['마이그레이션 체크리스트',coreDocs+'/ko/operations/migration-0.4.ko.md#업그레이드-체크리스트']]
},
{
  title:'Spring Boot 4로 옮기기',
  list:['fluxgate-spring-boot3-starter를 fluxgate-spring-boot4-starter로 바꿉니다. @RateLimit을 쓰면 spring-boot-starter-aop도 spring-boot-starter-aspectj로 바꾸세요. 애노테이션, 속성, 필터, 메트릭의 이름은 같습니다.', 'Redis와 MongoDB 어댑터는 같은 0.7.0으로 직접 선언하세요. 0.5.x의 Redis 모듈은 Boot 4.1과 4.2의 Redis 클라이언트에서 동작하지 않습니다.', 'mongodb-driver-sync를 버전까지 지정해 선언했다면 지우세요. 옛 드라이버가 섞이면 Boot 4 앱이 시작하지 못합니다.', 'Boot 2.7에서는 Java 17로 올리고, 직접 쓴 javax.servlet import를 jakarta.servlet으로 바꾸세요. MongoDB 드라이버 버전을 올린 설정도 지우세요. mongodb.version 속성이 남아 있으면 Boot 4 빌드가 멈춥니다.'],
  links:[['Boot 4 스타터 안내',coreSource+'/fluxgate-spring-boot4-starter/README.ko.md'],['Boot 2 스타터에서 옮기기 (영문)',coreSource+'/fluxgate-spring-boot2-starter/README.md#deprecated-in-070']]
},
{
  title:'Studio를 0.7.1로 올리기',
  text:'API와 UI를 함께 바꾸고, MCP 서버를 쓴다면 Admin API, UI, MCP 서버 순서로 바꾸세요. 저장된 데이터를 옮길 필요는 없습니다. UI 서비스에 ADMIN_API_URL이 없었다면 추가하세요.',
  list:['0.5.x에서 올린다면 Admin API에 STUDIO_LIVE_FINGERPRINT_SECRET(32자 이상)을 지정하세요. 없으면 시작하지 않습니다. MongoDB는 6.0 이상이어야 합니다. MongoDB 권한을 컬렉션별로 부여한다면 studio_live_rollup과 studio_minute_rollup의 읽기, 쓰기, 인덱스 생성 권한도 주세요. Compose로 실행한 환경은 해당하지 않습니다.', 'Redis를 쓰는 서비스가 셀 수 없는 토큰 버킷은 저장할 때 거절합니다. 토큰 버킷은 하루 104,249회, 30일 3,474회까지 됩니다. 이미 켜져 있는 규칙이 이 한도를 넘으면 콘솔의 규칙 화면이 알려 줍니다.', 'MongoDB 권한을 컬렉션별로 부여한다면 Studio 계정에 rate_limit_rules_policies와 rate_limit_rules_revisions 컬렉션의 find 권한을 주세요.', 'Compose는 폴더 이름으로 데이터 볼륨을 구분하므로, 새 폴더에 풀면 빈 데이터로 시작합니다. 이전 폴더의 .env를 옮기고 docker compose -p에 이전 프로젝트의 이름을 지정하세요. 이름은 이전 폴더 이름에서 점을 뺀 것입니다. 폴더가 fluxgate-studio-0.7.0이었다면 docker compose -p fluxgate-studio-070 up --build입니다.', 'MCP 서버도 Compose로 실행한다면 up 앞에 -f docker-compose.yml -f docker-compose.mcp.yml을 함께 지정하세요.'],
  links:[['Studio 0.7.1 릴리스 노트',studioSource+'/docs/releases/0.7.1.ko.md'],['Studio 0.7.0 릴리스 노트',studioSource+'/docs/releases/0.7.0.ko.md']]
},
{title:'0.3.7 writer의 ACL 손실',text:'격리 MongoDB 7.0.26의 합성 데이터 실험에서 0.3.7 writer가 새 형식의 기존 문서를 다시 저장하면 deniedIps, deniedKeys, aclUpdatedAt 필드가 사라지는 것을 확인했습니다. 구버전 서비스가 읽을 수 있다는 사실은 안전하게 쓸 수 있다는 뜻이 아닙니다.'},
{title:'중복 ID와 인덱스',text:'새 구조에서 ruleSetId가 다른 문서에 같은 id를 허용하면 구버전 id 단독 쓰기·삭제가 모호해질 수 있습니다. 컬렉션에 unique id_1 인덱스가 남아 있으면 새 인덱스를 만들어도 앱이 시작하지 않습니다. 백업을 확인하고 구버전 writer를 모두 멈춘 뒤 이행 안내의 순서대로 바꾸세요. 운영 인덱스를 자동으로 삭제하거나 변경하지 마세요.',links:[['MongoDB 규칙 ID 이행 안내',coreDocs+'/architecture/lts-mongo-identity-migration.ko.md']]},
{title:'Redis 카운터 이관과 혼합 버전',text:'0.5.0부터 Redis 키 형식과 토큰 버킷의 타임스탬프 단위가 0.3.x와 다릅니다. 서로 다른 키를 쓰는 클라이언트가 동시에 요청을 처리하면 동일 정책의 quota가 나뉘어 제한을 초과할 수 있습니다. 단순 키 이름 변경은 안전한 이관 방법이 아닙니다. 구버전 writer를 차단하고 카운터·시간 단위·TTL·롤백을 함께 검증하기 전에는 무중단 호환이나 자동 이관을 가정하지 마세요.',links:[['0.3.x의 Redis 전환과 롤백',coreDocs+'/operations/shared-redis-legacy-migration.ko.md']]},
{title:'안전한 순서 / rollback',list:['모든 writer의 정확한 버전과 대상 DB 파악','복원 시험을 포함한 백업 검증','합성 또는 승인된 복제 환경에서 인덱스·정책 검증','구버전 writer를 분리한 뒤 승인된 이관 수행','변경 후 ACL·복합 식별자·카운터·TTL 검증','이전 버전 복귀 전 데이터 호환성 재평가']},
{title:'검증의 경계',text:'ACL 손실, 중복 ID, Redis 카운터에 관한 위 설명은 0.3.7 및 0.5.0 개발 소스와 합성 데이터에 대한 결과입니다. 운영 데이터, 운영 이전 아티팩트와의 동일성, 모든 UI/API 혼합 조합, 전체 signed PubSub 경로는 검증 완료를 주장하지 않습니다. 자동 마이그레이션 도구나 백업 보장도 아닙니다.',links:[['고정 커밋의 상세 검증 가이드','https://github.com/OpenFluxGate/fluxgate-studio/blob/1419b4cc43035ebdfbbdc1118c7a1193ac33aa7b/deploy/UPGRADE-ROLLBACK.md']]}
]},
{slug:'reference',label:'개념 / Reference',eyebrow:'MENTAL MODEL',title:'작은 개념으로 읽는 요청 제한.',intro:'용어를 같은 의미로 사용하면 설정과 장애 분석이 간결해집니다.',sections:[
{title:'ruleSetId / id',text:'ruleSetId는 규칙 집합, id는 그 안에서의 규칙 식별자입니다. 새 복합 식별자를 구버전 id 단독 접근과 혼동하지 마세요.'},
{title:'Token bucket / band / refill / rate limit',text:'버킷은 요청이 소비할 토큰을 가집니다. band는 용량과 시간창 등 제한 조건을 나타냅니다. 여러 band를 조합할 때 짧은 폭주 제한과 장기 한도를 각각 검증하세요. refill과 명시적 reset은 서로 다른 동작입니다.'},
{title:'Scope / key',text:'scope는 어떤 요청들을 묶을지 정의하고 key는 실제 버킷의 식별에 사용됩니다. IP·사용자·API key·복합 키의 선택은 공정성, 보안 및 cardinality에 영향을 줍니다.'},
{title:'Configuration reference',text:'프로퍼티 기본값과 API signature는 선택한 릴리스의 소스를 기준으로 확인하세요. 개발 트랙과 발행 버전이 다를 수 있어 여기에서는 검증되지 않은 전체 설정표를 복제하지 않습니다.',links:[['Core v0.7.0 설정 레퍼런스',coreSource+'/README.ko.md#설정-레퍼런스'],['Core 공식 소스','https://github.com/OpenFluxGate/fluxgate'],['Studio 공식 소스','https://github.com/OpenFluxGate/fluxgate-studio']]}
]},
{slug:'releases',label:'버전 상태',eyebrow:'RELEASE STATUS',title:'FluxGate 릴리스와 다운로드',intro:'최신 버전은 Core 0.7.0과 Studio 0.7.1입니다. 설치할 구성요소에 맞는 파일과 안내를 선택하세요.',sections:[
{title:'Core v0.7.0 · 2026-12-28',text:'GitHub 릴리스와 Maven Central에서 0.7.0을 받을 수 있습니다. Maven 또는 Gradle로 설치할 때는 groupId io.github.openfluxgate와 버전 0.7.0을 사용하세요. Spring Boot 4 스타터(fluxgate-spring-boot4-starter)를 처음으로 배포했고, 애플리케이션 테스트용 fluxgate-testkit도 이 버전부터 쓸 수 있습니다. Boot 2 스타터는 지원 종료 예정이며 0.8.0에서 없어집니다.',links:[['GitHub 릴리스',coreRelease],['한국어 릴리스 안내',coreDocs+'/release-0.7.0.ko.md'],['변경 기록 (영문)',coreSource+'/CHANGELOG.md'],['Maven / Gradle 설치','/docs/start/']]},
{title:'Maven Central에서 다운로드',text:'parent POM과 모듈별 JAR입니다. Spring 앱에서는 Boot 버전에 맞는 스타터 하나를 선택하세요. fluxgate-testkit은 test scope로 선언합니다. Envoy 외부 인가 서비스는 별도 JAR로 제공됩니다.',links:mavenFiles},
{
  title:'Studio v0.7.1 · 2026-12-31',
  text:'직접 호스팅용 Admin API와 웹 UI를 같은 릴리스에서 받으세요. Core 0.7.0으로 빌드했습니다. Docker Compose, MCP 서버, 한·영 설치 설명서는 소스 압축 파일에 들어 있습니다.',
  links:[['Studio GitHub 릴리스',studioRelease],['Admin API (ZIP)',studioFiles.api],['웹 UI (ZIP)',studioFiles.ui],['설치 소스 (tar.gz)',studioFiles.source],['SHA256SUMS',studioFiles.checksums],['Studio 설치 및 공개 데모','/docs/studio/'],['AI 앱 연결 (MCP)','/docs/mcp/']]
},
{
  title:'Core와 Studio의 짝',
  text:'0.7.0부터 Core와 Studio는 앞의 두 자리가 같은 번호를 씁니다. Studio 0.7.x에는 Core 0.7.x를 쓰세요. 마지막 자리는 서로 다를 수 있습니다. Core 0.5.x를 쓰는 서비스도 Studio 0.7.x와 함께 쓸 수 있습니다. Studio가 0.6.0과 0.6.1을 이미 썼기 때문에 Core 0.6.0은 없습니다.',
  links:[['Spring Boot와 Java 지원','/docs/core/'],['이전 버전에서 올리기','/docs/upgrade/']]
},
{
  title:'이전 버전',
  text:'Core 0.5.1은 2026-12-27에 나온 0.5.x의 마지막 버전이고, 0.5.0은 2026-11-20에 나왔습니다. 보안 수정은 0.7.x에만 제공합니다. 이전 버전의 파일과 설명은 각 릴리스에 남아 있습니다.',
  links:[['Core v0.5.1','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.5.1'],['Core v0.5.0','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.5.0'],['Studio 전체 릴리스','https://github.com/OpenFluxGate/fluxgate-studio/releases']]
},
{title:'0.3.8 · Redis 모듈 발행',text:'2026-11-17에 fluxgate-redis-ratelimiter 0.3.8이 발행됐습니다. 내장 standalone/cluster provider의 KEYS를 SCAN으로 교체하는 유지보수 릴리스입니다. 당시 Core, parent POM, Spring Boot starter는 0.3.7을 유지했습니다. 이 릴리스는 Redis 모듈만 갱신했습니다.',links:[['0.3.8 공식 릴리스 및 적용 방법','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.3.8']]},
{title:'0.3.8 적용 시 주의',text:'0.3.8은 시작할 때마다 Redis 비밀번호 전체를 로그에 남길 수 있고 더 이상 수정하지 않습니다. 0.7.0으로 올린 뒤 옛 로그 파일을 지우고 비밀번호를 바꾸세요. 내장 provider는 Redis ACL에 SCAN 권한이 필요하며 KEYS fallback은 없습니다. 사용자 정의 provider나 애플리케이션 코드까지 KEYS가 제거됐다는 뜻은 아닙니다. SCAN은 원자적 snapshot이 아니고 목록 반환 API는 여전히 메모리를 사용합니다. 0.3.7로 롤백하면 기존 blocking KEYS 위험도 돌아옵니다. 이 패치는 포괄적인 보안 업데이트가 아니므로 기존 의존성의 별도 보안 평가가 필요합니다.',links:[['이전 버전에서 올리기','/docs/upgrade/']]},
{title:'0.3.x · 기존 사용 환경',text:'기존 버전 사용자는 정확한 패치 버전과 발행된 아티팩트를 확인하세요. 0.3.7 호환성 실험 결과를 모든 0.3.x 버전에 일반화하지 않습니다. 0.7.0보다 오래된 버전은 더 이상 지원하지 않으므로 0.7.0으로 올리세요.',links:[['이전 버전에서 올리기','/docs/upgrade/']]},
{title:'근거 확인',text:'Git tag, Maven 아티팩트, CI commit 및 운영 실행 파일은 각각 확인합니다. README의 버전 문자열이나 CI 성공 하나만으로 나머지를 추정하지 마세요.',links:[['Core releases','https://github.com/OpenFluxGate/fluxgate/releases'],['Core CI','https://github.com/OpenFluxGate/fluxgate/actions'],['Studio releases','https://github.com/OpenFluxGate/fluxgate-studio/releases']]}
]}
];

