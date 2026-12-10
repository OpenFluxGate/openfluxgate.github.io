// New FluxGate content, independent of the inherited template.
import {apiDemo, boot3Gradle, boot3Maven, composeSetup, coreDocs, coreRelease, mavenFiles,
  studioDemo, studioFiles, studioRelease, studioSource} from './release.mjs';

export const pages = [
{"slug": "quickstart", "label": "프롬프트 퀵 가이드", "eyebrow": "ASSISTED SETUP", "title": "프롬프트로 적용을 준비하기", "intro": "코딩 도우미에게 프로젝트의 실제 버전과 설정을 읽게 한 뒤 최소 변경과 검증을 요청합니다. FluxGate 자체의 자연어 설정 기능은 아닙니다.", "sections": [{"title": "사용 전 준비", "list": ["적용할 애플리케이션 저장소를 코딩 도우미에서 엽니다. 현재 실행 모듈과 대상 환경을 지정하세요.", "아래 프롬프트는 검토와 로컬 수정·테스트 요청입니다. 자동 설치나 배포 완료를 보장하지 않습니다.", "신규 도입에는 0.5.0 릴리스의 스타터와 샘플을 사용하세요. 0.3.x에서 올릴 때는 공유 Redis 카운터와 MongoDB writer의 전환 계획을 먼저 확인하세요."]}, {"title": "복사해서 사용할 프롬프트", "code": "이 프로젝트에 FluxGate를 안전하게 적용하거나 업데이트해 주세요.\n\n1. 먼저 변경하지 말고 저장소의 README/AGENTS.md와 실제 빌드 설정을 읽어\n   JDK, Spring Boot, FluxGate, Redis 클라이언트의 현재 버전과 실행 모듈을 보고하세요.\n   신규 도입인지 0.3.x에서 0.5.0으로 올리는 작업인지 구분하세요.\n2. https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.5.0 에서 릴리스와 좌표를 확인하세요.\n   앱에 맞는 Boot 2 또는 Boot 3 스타터 하나를 고르고 사용하는 FluxGate 모듈을 0.5.0으로 맞추세요.\n   0.3.x에서 올릴 때는 Redis 0.3.8 고정도 확인하세요. 기존 writer 중지, 복원 시험,\n   카운터·ACL 전환과 롤백 계획을 마련한 뒤 의존성 변경을 제안하세요.\n3. 신규 통합이면 선택한 발행 버전의 공식 샘플과 소스에서 설정 키·빈·API를\n   확인한 뒤 최소 변경안을 제시하세요. 존재하지 않는 설정을 추측하지 마세요.\n   Boot 2에는 Spring 6를 억지로 혼합하지 말고 잔여 보안 위험을 구분하세요.\n4. Redis 주소·계정은 기존 환경변수/비밀 관리 체계를 사용하세요.\n   토큰·암호·실제 회원정보를 코드, 로그, 프롬프트에 넣지 마세요.\n   합성 데이터와 격리된 테스트 Redis만 사용하세요.\n5. 서비스별 키 namespace와 TTL을 확인하고 내장 provider에 SCAN 권한이\n   필요한지 점검하세요. KEYS fallback, 전체 공용 Redis 삭제, 운영 ACL 변경,\n   자동 데이터 이관은 하지 마세요.\n6. 실제 설정과 코드에 맞춰 동일 키의 허용·한도 초과·refill 회복·명시적 reset,\n   Redis 오류 시 fail-open/fail-closed 정책을 검증하세요.\n   애플리케이션이 HTTP 통합이라면 기대 429와 실제 응답을 확인하세요.\n7. 수정 diff, 실행한 명령, 통과/실패/미실행 검사, 남은 위험과 롤백 절차를 보고하세요.\n   의존성 검사 실패를 숨기거나 보안 게이트를 낮추지 마세요.\n   별도 승인 없이 커밋 푸시·머지·배포·운영 데이터 변경을 하지 마세요.\n\n판단에 필요한 정보가 코드에서 확인되지 않으면 정확히 어떤 값이 필요한지 질문하세요."}, {"title": "결과를 확인하는 방법", "list": ["최종 의존성 트리에서 선택한 스타터와 사용 중인 FluxGate 모듈이 0.5.0인지 확인합니다. 기존 0.3.7 또는 Redis 0.3.8 고정이 남아 있는지 확인하세요.", "설정 키·클래스·빈 이름이 실제 선택 버전의 코드에 존재하는지 근거 파일을 받습니다.", "통과한 테스트의 명령·환경과 실행하지 못한 검사를 구분해 받습니다.", "기능 호환성 테스트와 보안 검사 결과를 별도로 확인하고 승인한 배포 경로를 사용합니다."]}, {"title": "관련 문서", "links": [["Maven / Gradle 적용 방법", "/docs/start/"], ["Boot 2 / 3 지원과 보안 경계", "/docs/core/"], ["운영 체크리스트", "/docs/operations/"], ["Core v0.5.0 릴리스", coreRelease]]}]},
{slug:'start', label:'시작하기', eyebrow:'GET STARTED', title:'첫 번째 정책부터, 차근차근.', intro:'설치 명령보다 먼저 사용할 버전과 실행 경로를 선택하세요. 로컬 실험과 운영 적용은 다른 단계입니다.', sections:[
{title:'01. 버전 확인', text:'FluxGate Core v0.5.0은 GitHub와 Maven Central에 발행됐습니다. groupId는 io.github.openfluxgate입니다. 0.3.x에서 올릴 때는 기존 writer와 Redis 카운터 전환을 먼저 계획하세요.', links:[['Core v0.5.0 릴리스',coreRelease],['0.5.0 파일 목록','/docs/releases/'],['0.3.x 업그레이드와 롤백','/docs/upgrade/']]},
{title:'02. 실행 경로 선택', text:'Spring 앱에는 사용하는 Boot 버전에 맞는 스타터 하나를 추가합니다. 프록시에서 요청을 제한하려면 Envoy 외부 인가 서비스를, 정책을 관리하려면 Studio UI와 Admin API를 사용하세요.',links:[['Core / Spring','/docs/core/'],['Envoy','/docs/envoy/'],['Studio 설치 및 데모','/docs/studio/']]},
{
  title:'Maven으로 Spring Boot 스타터 설치',
  text:'Boot 3와 Java 17 이상을 사용하는 앱은 pom.xml의 dependencies에 다음 항목을 추가하세요. Boot 2.7과 Java 11 이상에서는 artifactId를 fluxgate-spring-boot2-starter로 바꾸고 버전은 0.5.0으로 유지하세요.',
  code:boot3Maven
},
{
  title:'Gradle로 Spring Boot 스타터 설치',
  text:'Gradle Groovy DSL에서는 dependencies 블록에 다음 줄을 추가하세요. Boot 2.7에서는 boot2 스타터를 선택하세요. Redis 카운터나 MongoDB 규칙 저장소를 사용하면 해당 어댑터도 0.5.0으로 선언하세요.',
  code:boot3Gradle
},
{title:'해결된 의존성 확인',text:'애플리케이션의 실행 모듈에서 사용하는 빌드 도구의 명령을 실행하세요. 선택한 스타터와 Core가 0.5.0인지 확인하고 Redis를 0.3.8로 고정한 선언이나 버전 잠금도 점검하세요.',code:"# Maven\nmvn dependency:tree '-Dincludes=io.github.openfluxgate:*'\n\n# Gradle\n./gradlew dependencyInsight --dependency fluxgate-core --configuration runtimeClasspath"},
{title:'기존 0.3.x 앱',text:'0.3.7을 유지하면서 Redis 모듈만 패치하려면 v0.3.8 릴리스의 레시피를 사용하세요. 0.5.0으로 올리는 경우에는 공유 quota의 기존 writer를 중지하고 복원·전환 절차를 검증한 뒤 사용하는 FluxGate 모듈을 함께 올리세요.',links:[['0.3.x → 0.5.0 업그레이드','/docs/upgrade/'],['Redis 전용 v0.3.8 패치','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.3.8']]},
{title:'03. 릴리스 소스와 샘플 확인',text:'태그를 지정해 예제와 설정을 설치한 버전에 맞추세요.',code:'git clone --branch v0.5.0 --depth 1 https://github.com/OpenFluxGate/fluxgate.git\ncd fluxgate',links:[['v0.5.0 릴리스 안내',coreDocs+'/release-0.5.0.ko.md']]},
{title:'04. 첫 429를 검증하는 순서',text:'격리된 로컬 Redis와 합성 정책으로 허용 요청, 한도 초과, refill 이후 회복을 확인하세요. 요청마다 같은 scope/key를 사용해야 동일 카운터를 검사할 수 있습니다. 한도·시간창·테스트 요청 수를 명시하고, 429가 아닌 5xx는 성공으로 처리하지 마세요. 실행 가능한 통합 레시피의 버전별 재검증은 진행 중이며 이 페이지는 그 검증 완료를 주장하지 않습니다.',links:[['실패 동작과 체크리스트','/docs/operations/']]}
]},
{slug:'core',label:'Core / Spring',eyebrow:'APPLICATION INTEGRATION',title:'애플리케이션 가까이에서 제어.',intro:'규칙, 키, 카운터의 역할을 나누면 요청 제한의 동작을 이해하기 쉬워집니다.',sections:[
{title:'정책과 상태를 분리',text:'Core는 요청과 규칙을 평가하는 기본 모델을 제공합니다. Redis 통합은 분산 카운터를, MongoDB 어댑터는 동적 규칙 저장을 담당합니다. 저장소마다 다른 역할과 장애 영향을 가진다는 점을 구성에 반영하세요.'},
{title:'어떤 요청을 같은 버킷에 넣을까요?',text:'GLOBAL, PER_IP, PER_USER, PER_API_KEY, CUSTOM 등 scope에 따라 키를 선택합니다. 사용자·테넌트 식별자는 신뢰할 수 있는 인증 결과에서 가져오세요. 클라이언트가 임의로 보낸 X-User-Id나 forwarded header를 검증 없이 신뢰하면 제한을 우회할 수 있습니다.'},
{title:'Spring Boot 지원 상태',text:'0.5.0은 Boot 2.7과 Boot 3용 스타터를 각각 제공합니다. Boot 2는 Java 11 이상과 javax.servlet, Boot 3는 Java 17 이상과 jakarta.servlet을 사용합니다. 릴리스의 Spring 의존성 공지와 실제 앱의 런타임 의존성을 함께 확인하세요.',links:[['버전별 상태','/docs/releases/'],['0.5.0 Spring 의존성 공지',coreDocs+'/release-0.5.0-readiness.ko.md']]},
{"title":"신규 통합에 Boot 3를 권장하는 이유","text":"Spring Boot 2.x는 2.7.18을 마지막으로 OSS 지원이 종료됐습니다. Boot 3는 Java 17 / Jakarta 기반이고 Spring 6는 해당 CVE와 관련된 레거시 HTTP Invoker 기능을 제거했습니다. 따라서 신규 통합의 방향으로 Boot 3를 권장합니다. 다만 모든 Boot 3 버전의 현재 지원이나 취약점 부재를 보장하지 않으며, 선택한 정확한 버전의 유지보수 상태와 전체 의존성을 별도로 확인해야 합니다.","links":[["Spring 공식: Boot 2 OSS 지원 종료","https://spring.io/blog/2023/11/23/spring-boot-2-7-18-available-now/"],["Broadcom: HTTP Invoker와 Spring 5.3 / 6","https://knowledge.broadcom.com/external/article/457652/clarification-cve20161000027-as-a-false.html"]]},
{"title":"Boot 2를 유지하는 이유와 남는 위험","text":"Java 11 / javax 기반 소비자가 즉시 플랫폼을 이전하기 어려워 0.5.0에서 Boot 2.7용 스타터를 제공합니다. 호환성 지원은 업스트림 보안지원 연장이나 CVE 해결이 아닙니다. Spring Web의 CVE-2016-1000027 / GHSA-4wrc-f8pq-fpqp는 HTTP Invoker로 신뢰할 수 없는 Java 객체를 역직렬화할 때의 위험입니다. Broadcom은 미사용 앱의 탐지가 오탐일 수 있다고 설명하지만 Spring 5.3.x에 이 문제의 backport 코드 패치는 없다고 명시합니다. 소비자 앱의 실제 노출 검토 없이 일괄적으로 안전하다고 판정하거나 스캐너를 무시하지 않습니다.","links":[["공식 설명과 노출 평가 지침","https://knowledge.broadcom.com/external/article/457652/clarification-cve20161000027-as-a-false.html"],["검토 중인 FluxGate 지원정책 PR #85","https://github.com/OpenFluxGate/fluxgate/pull/85"]]},
{"title":"다른 제품은 어떻게 대응했나요?","list":["Atlassian Bitbucket: 해당 클래스 미사용을 확인하고 Spring 포크에서 remoting 패키지를 제거했습니다. 그 패키지를 쓰는 플러그인은 수정이 필요하다고 안내했습니다.","WSO2: 공식 공지에 나열된 제품에 Spring 5.3.31~5.3.39의 수정 포크를 포함하고 취약 클래스를 제거했습니다. 원본 Spring 5.3.39의 무해성을 의미하지 않습니다.","IBM OpenPages: 사용하지 않는 문제 코드를 제거한 별도 spring-web JAR를 제품에 포함하고 업데이트를 권고했습니다. 원본 JAR의 버전명만 바꾼 해결책이 아닙니다."],"links":[["Atlassian 공식 릴리스 노트","https://confluence.atlassian.com/bitbucketserver/bitbucket-data-center-9-0-release-notes-1369277827.html"],["WSO2 공식 CVE 설명","https://security.docs.wso2.com/en/latest/security-announcements/cve-justifications/2025/CVE-2016-1000027/"],["IBM 공식 보안 공지","https://www.ibm.com/support/pages/security-bulletin-ibm-openpages-ibm-cloud-pak-data-vulnerable-spring-web-unsafe-deserialization-cve-2016-1000027-0"]]},
{"title":"FluxGate가 벤더 포크를 자동으로 넣지 않는 이유","text":"완제품 벤더와 달리 FluxGate는 소비자 애플리케이션 전체의 Spring 의존성과 사용 기능을 통제하지 못합니다. 임의로 Spring을 교체하거나 클래스를 제거하면 다른 기능과 모듈 정합성, 지원 계약에 영향을 줄 수 있습니다. HeroDevs NES에는 HTTP Invoker를 제외하는 no-remoting classifier 선택지가 있지만 기본 JAR는 호환성을 위해 해당 기능을 유지합니다. 계약·비용·라이선스/재배포 권리, 전체 앱의 의존성 정합성과 기능 검증이 필요한 별도 선택지이며 FluxGate에 적용 또는 검증 완료한 구성은 아닙니다. Boot 2에 Spring 6만 강제로 덮어쓰는 방식도 안내하지 않습니다.","links":[["HeroDevs 공식: no-remoting 선택지","https://docs.herodevs.com/spring/additional-info/cve-2016-1000027"],["FluxGate 지원정책 검토","https://github.com/OpenFluxGate/fluxgate/pull/85"]]},
{"title":"소비자 보안 검토 체크리스트","list":["실제 실행 앱의 Boot/Spring 버전·전체 전이 의존성과 활성 프로파일을 기록합니다.","HttpInvokerServiceExporter 계열 및 사용자 정의 Java 역직렬화 코드가 실제로 등록·노출되는지 확인합니다. Java/XML 설정, Servlet, 부모·자식 컨텍스트와 동적 등록도 포함합니다.","미사용 HTTP Invoker endpoint를 제거하고 신뢰할 수 없는 입력이 역직렬화 경로에 도달하지 않도록 합니다. 인증이나 사내망만으로 안전을 단정하지 않습니다.","새 의존성이나 설정 변경 뒤 기능·기동·보안 검사를 다시 실행합니다. 한 CVE의 노출 검토는 다른 취약점까지 해결했다는 뜻이 아닙니다.","검토 책임자·근거·잔여 위험·재검토일을 남깁니다. 문서화나 제한된 테스트 통과는 보안 게이트 통과 또는 배포 승인이 아닙니다."]},
{title:'정책 변경 시 카운터 동작',text:'0.5.0은 기본적으로 LEGACY_RESET을 사용합니다. PUBLISHED_EPOCH를 구성한 경우 일반 정책 발행은 사용한 quota를 보존하고 명시적인 reset은 새 epoch를 시작합니다.',links:[['설정 조건과 동작','/docs/operations/']]},
{
  title: '0.5.0 서블릿 스타터 선택 및 필터 활성화',
  text: '발행된 스타터의 빌드 조합은 Boot 2.7.18·Java 11·javax.servlet(fluxgate-spring-boot2-starter)과 Boot 3.5.16·Java 17·jakarta.servlet(fluxgate-spring-boot3-starter)입니다. 앱에 맞는 스타터 하나를 선택하고 Core 버전을 0.5.0으로 맞추세요.',
  list: ['FluxgateRateLimitHandler 빈을 등록하고 설정 클래스에 @EnableFluxgateFilter를 추가하세요. fluxgate.ratelimit.default-rule-set-id에 기존 규칙 세트의 ID(예: api-limits)를 지정하세요. 서블릿 앱에서 활성화된 필터가 등록됩니다.', '대상 프로파일로 앱을 기동해 fluxgateRateLimitFilter 등록을 확인하세요. HTTP 429를 확인하려면 해당 경로에 일치하는 규칙에 REJECT_REQUEST를 설정하고 기본 응답 작성기를 사용하세요. 같은 시험 식별자로 할당량이 소진될 때까지 요청해 허용·차단 응답을 기록하세요. WAIT_FOR_REFILL은 대기 후 요청을 허용할 수 있습니다. 별도 실행에서 fluxgate.ratelimit.enabled=false로 바꿔 필터 등록이 사라지는지도 확인하세요.'],
  links: [['v0.5.0 서블릿 필터 샘플', 'https://github.com/OpenFluxGate/fluxgate/tree/v0.5.0/fluxgate-samples/fluxgate-sample-filter']]
}
]},
{slug:'envoy',label:'Envoy',eyebrow:'AT THE EDGE',title:'프록시 경계에서도 같은 질문.',intro:'어떤 요청을 제한하고, 판정 서비스가 실패하면 무엇을 할지 먼저 결정합니다.',sections:[
{title:'Envoy 외부 인가 서비스',text:'Envoy Gateway가 fluxgate-envoy-extauth의 /authz에 허용 여부를 묻습니다. 인가 서비스는 MongoDB의 발행된 정책과 Redis의 공유 카운터를 조회합니다. 백엔드에 Java 스타터를 추가하지 않고도 이 경로를 사용할 수 있습니다.',links:[['v0.5.0 Envoy 설치 및 로컬 검증',coreDocs+'/ko/guides/envoy-local-testing.ko.md'],['Maven Central JAR 목록','/docs/releases/']]},
{title:'애플리케이션 제한과 중복 적용',text:'프록시와 애플리케이션이 동일 요청에 두 번 토큰을 소비하지 않는지 확인하세요. 의도한 계층별 제한이면 키와 정책 소유권을 구분하고, 각 계층의 거절 원인을 관측 가능하게 만드세요.'},
{title:'배포 전 검증',text:'허용, 과다 요청, 판정 서버 timeout, Redis 단절, identity 누락을 별도 테스트합니다. 0.5.0 소스의 실제 통합 범위와 릴리스 노트를 확인한 후 고정된 버전으로 검증하세요.',links:[['Core 저장소에서 구현 확인','https://github.com/OpenFluxGate/fluxgate'],['운영 체크리스트','/docs/operations/']]}
]},
{
  slug:'mcp', label:'MCP 설계', eyebrow:'DESIGN PROPOSAL', title:'MCP 연동 설계 제안',
  intro:'후속 버전을 위한 제안입니다. FluxGate 0.5.0에는 MCP 서버와 도구가 없습니다. 제안한 어댑터는 요청한 사용자의 권한으로 기존 Admin API를 호출합니다.',
  sections:[
    {title:'운영자가 조회할 수 있는 정보',list:['규칙 조회는 권한이 있는 테넌트의 목록과 ID별 상세를 제공합니다.', '이벤트 분석은 제한된 기간의 허용·차단 판정을 집계합니다. 기본 응답은 집계값이고 반환량과 타임아웃을 제한합니다.', '상태 조회는 마지막 관측 성공 시각과 데이터 출처를 표시합니다. 접근 거부, 데이터 부재, 백엔드 오류를 구분합니다.']},
    {title:'정책 변경 제안과 승인',text:'별도 제안 권한을 가진 사용자는 특정 규칙 리비전을 기준으로 변경안을 작성합니다. Studio 승인 화면에 테넌트, 대상, 정확한 변경 내역과 만료 시각을 표시합니다. Admin API는 승인자 신원, 변경 권한과 현재 리비전을 다시 검사한 뒤 승인된 변경을 한 번 적용합니다. 대상이나 리비전이 바뀌면 다시 승인받습니다.'},
    {title:'인가 및 데이터 처리',list:['사용자를 인증하고 커서 페이지를 포함한 모든 호출에 서버에서 테넌트와 권한을 결속합니다. 조회·제안·적용 권한을 분리하고 기존 Admin API 인가를 재사용합니다. 어댑터의 DB 직접 접근은 제외합니다.', '허용 목록의 필드만 반환하고 IP·사용자 식별자·토큰을 가립니다. 규칙명·설명·이벤트 텍스트는 신뢰할 수 없는 데이터로 취급합니다. 여기에 포함된 지시로 권한·테넌트를 바꾸거나 도구 호출을 승인할 수 없습니다.', '요청자, 테넌트, 도구, 대상 리비전, 승인자와 결과를 감사 기록에 남깁니다. 자격증명과 이벤트 원문은 기록에서 제외합니다.']},
    {title:'구현 전에 필요한 검증',text:'먼저 API 인가와 테넌트 격리 범위를 검토합니다. 교차 테넌트 접근, 만료·재사용된 승인, 동시 수정, 비식별 처리, 도구 결과에 포함된 악성 지시를 시험 항목으로 정의합니다. 설계 승인과 구현 검토를 거쳐 후속 버전의 출시 여부를 결정합니다.'}
  ]
},
{slug:'studio',label:'Studio',eyebrow:'CONTROL PLANE',title:'정책을 보고, 변경을 이해하세요.',intro:'Studio는 규칙 관리와 관찰을 위한 UI/API입니다. 관리 화면의 성공과 데이터 경로의 성공은 따로 확인해야 합니다.',sections:[
{
  title:'Studio 0.5.0 설치 파일',
  text:'직접 호스팅하려면 같은 릴리스의 Admin API와 웹 UI를 함께 사용하세요. 릴리스 페이지에 미리 빌드한 두 ZIP의 압축 해제·검증 절차가 있습니다. ZIP 두 개와 소스 압축 파일, SHA256SUMS를 같은 디렉터리에 받으면 아래 명령으로 세 파일을 확인할 수 있습니다.',
  code:'shasum -a 256 -c SHA256SUMS',
  links:[['Admin API (ZIP)',studioFiles.api],['웹 UI (ZIP)',studioFiles.ui],['설치 소스 (tar.gz)',studioFiles.source],['SHA256SUMS',studioFiles.checksums],['Studio v0.5.0 릴리스 및 설치 절차',studioRelease],['API·UI 배치와 복구',studioSource+'/deploy/candidate/README.ko.md']]
},
{
  title:'Docker Compose로 로컬에서 시작',
  text:'BuildKit과 Docker Compose 2.17 이상을 준비하세요. 호스트의 hosts 파일에 127.0.0.1 keycloak을 추가해 브라우저와 컨테이너가 같은 로그인 주소를 사용하게 합니다. 설치 소스를 받은 디렉터리에서 다음 명령을 실행한 뒤 http://localhost:3000을 여세요. 외부에 제공할 때는 전용 계정, HTTPS, 운영 인증 설정을 적용하세요.',
  code:composeSetup,
  links:[['0.5.0 한국어 설치 안내',studioSource+'/README.ko.md#빠른-시작']]
},
{
  title:'공개 데모',
  text:'2026년 11월 20일 확인 기준, 3000 포트에서는 데이터를 마스킹한 기존 Studio 데모가 운영 중입니다. Studio 0.5.0을 설치하려면 위 릴리스 파일을 사용하세요. 8080 포트에서는 별도로 운영하는 요청 제한 API 데모의 Swagger UI를 볼 수 있습니다.',
  links:[['기존 Studio 마스킹 데모 (HTTPS)',studioDemo],['요청 제한 API · Swagger UI (HTTPS)',apiDemo]]
},
{title:'Audit TTL은 보존정책입니다',text:'audit 인덱스는 자동 생성을 켰을 때 생성됩니다. STUDIO_AUDIT_CREATE_INDEXES=false는 기존 TTL 인덱스를 제거하거나 만료 삭제를 중단하지 않습니다. 기존 expireAfterSeconds와 데이터 보존 승인을 먼저 확인하세요.'},
{title:'정책 편집 시 확인',text:'빈 attributes 편집, tags 빈 배열, ACL 필드, ruleSetId와 id 조합을 포함하여 저장 전후 데이터를 비교하세요. 구버전 writer와 공유 DB를 쓰면 새 필드가 사라질 수 있습니다. UI 성공 알림만으로 호환성을 판단하지 마세요.',links:[['업그레이드 위험','/docs/upgrade/']]},
{title:'관리 인터페이스 보호',text:'Studio를 인터넷에 그대로 노출하지 마세요. 인증·접근제어·TLS·비밀값 관리 및 감사 로그 접근 정책은 실제 배포 환경에서 별도로 검증해야 합니다. 이 문서는 보안 인증을 제공하지 않습니다.'},
{title:'향후 MCP 연동',links:[['설계 제안 읽기','/docs/mcp/']]}
]},
{slug:'operations',label:'운영',eyebrow:'OPERATE DELIBERATELY',title:'실패할 때의 동작까지 설계.',intro:'정상 응답보다 장애 경로와 복구 절차가 운영 품질을 결정합니다.',sections:[
{title:'장애 모드를 명시',text:'Redis 지연·연결 실패, MongoDB 조회 실패, 정책 누락, 관리 API 장애를 각각 테스트하세요. fail-open은 가용성, fail-closed는 접근 제한에 영향을 줍니다. 어느 쪽도 모든 서비스의 정답은 아닙니다.'},
{title:'공용 Redis 사용과 SCAN 비용',text:'전용 Redis가 필수는 아닙니다. 공용 Redis에서는 키 namespace, ACL, TTL, 메모리·연결 예산을 분리하고 서비스 간 영향을 측정하세요. 0.3.8의 SCAN은 KEYS의 장시간 blocking을 줄이는 변경이지 전체 키 탐색 비용을 없애는 변경이 아닙니다. 여러 Pod가 같은 초기화를 수행하면 중복 탐색이 늘고 Pub/Sub 수신 경로의 동기 탐색은 후속 알림을 지연시킬 수 있습니다. 규칙 변경이 드물어도 대규모 키 공간에서 부하를 검증하세요.'},
{title:'0.5.0 정책 갱신과 카운터',text:'기본 모드는 LEGACY_RESET입니다. 모든 writer가 준비되고 발행된 정책을 읽는 provider 계약을 충족하면 PUBLISHED_EPOCH를 선택할 수 있습니다. 이 모드에서 일반 정책 발행은 카운터를 보존하고 명시적 reset은 새 epoch를 사용합니다. 이전 키는 TTL에 따라 만료됩니다. 서비스별 지연과 공유 Redis 부하는 직접 측정하세요.',links:[['0.5.0 설정 조건과 동작',coreDocs+'/operations/shared-redis-published-epochs.md']]},
{title:'배포 전 체크리스트',list:['실행 중인 버전과 아티팩트 checksum 기록','백업 생성뿐 아니라 복원 가능 여부 확인','현재 인덱스·TTL·DB writer 목록 확인','health check와 실제 제한 요청을 함께 검증','이전 아티팩트 및 설정을 보존하고 복귀 절차 리허설','SSH·포트·ExecStart·권한을 실제 대상에서 확인']},
{title:'데이터 보존',text:'롤백용 바이너리만 남긴다고 데이터가 복원되지는 않습니다. 새 버전이 변경한 필드나 인덱스는 이전 버전과 호환되지 않을 수 있습니다. 삭제된 TTL 데이터와 구버전 writer가 제거한 ACL은 코드 롤백으로 되살아나지 않습니다.',links:[['업그레이드 및 롤백','/docs/upgrade/']]},
{title:'관측',text:'허용/거절 수, 판정 latency, 백엔드 오류, 정책 버전 및 reset 이력을 함께 보세요. 지표 라벨에 원문 API key나 무제한 사용자 식별자를 넣지 마세요. 벤치마크 수치는 환경·부하·버전이 명시되지 않으면 운영 용량 근거가 아닙니다.'}
]},
{slug:'upgrade',label:'업그레이드 / 롤백',eyebrow:'DATA COMPATIBILITY',title:'업그레이드 전에, writer부터 확인.',intro:'0.3.x와 0.5.0의 혼용은 단순한 바이너리 교체 문제가 아닙니다.',sections:[
{title:'0.3.7 writer의 ACL 손실',text:'격리 MongoDB 7.0.26의 합성 데이터 실험에서 0.3.7 writer가 새 문서를 저장할 때 deniedIps, deniedKeys, aclUpdatedAt 필드가 사라지는 동작을 확인했습니다. 구버전 서비스가 읽을 수 있다는 사실은 안전하게 쓸 수 있다는 뜻이 아닙니다.'},
{title:'중복 ID와 인덱스',text:'새 구조에서 ruleSetId가 다른 문서에 같은 id를 허용하면 구버전 id 단독 쓰기·삭제가 모호해질 수 있습니다. 기존 unique id_1 인덱스는 새 패턴과 충돌할 수 있습니다. 운영 인덱스를 자동으로 삭제하거나 변경하지 마세요.'},
{title:'Redis 카운터 이관과 혼합 버전',text:'0.5.0에서는 0.3.x와 Redis 키 형식 및 토큰 버킷의 타임스탬프 단위가 달라집니다. 서로 다른 키를 쓰는 클라이언트가 동시에 요청을 처리하면 동일 정책의 quota가 나뉘어 제한을 초과할 수 있습니다. 단순 키 이름 변경은 안전한 이관 방법이 아닙니다. 구버전 writer를 차단하고 카운터·시간 단위·TTL·롤백을 함께 검증하기 전에는 무중단 호환이나 자동 이관을 가정하지 마세요.',links:[['v0.5.0 Redis 전환과 롤백',coreDocs+'/operations/shared-redis-legacy-migration.md']]},
{title:'안전한 순서 / rollback',list:['모든 writer의 정확한 버전과 대상 DB 파악','복원 시험을 포함한 백업 검증','합성 또는 승인된 복제 환경에서 인덱스·정책 검증','구버전 writer를 분리한 뒤 승인된 이관 수행','변경 후 ACL·복합 식별자·카운터·TTL 검증','이전 버전 복귀 전 데이터 호환성 재평가']},
{title:'검증의 경계',text:'위 결과는 0.3.7 및 0.5.0 개발 소스와 합성 데이터에 대한 결과입니다. 운영 데이터, 운영 이전 아티팩트와의 동일성, 모든 UI/API 혼합 조합, 전체 signed PubSub 경로는 검증 완료를 주장하지 않습니다. 자동 마이그레이션 도구나 백업 보장도 아닙니다.',links:[['고정 커밋의 상세 검증 가이드','https://github.com/OpenFluxGate/fluxgate-studio/blob/1419b4cc43035ebdfbbdc1118c7a1193ac33aa7b/deploy/UPGRADE-ROLLBACK.md']]}
]},
{slug:'reference',label:'개념 / Reference',eyebrow:'MENTAL MODEL',title:'작은 개념으로 읽는 요청 제한.',intro:'용어를 같은 의미로 사용하면 설정과 장애 분석이 간결해집니다.',sections:[
{title:'ruleSetId / id',text:'ruleSetId는 규칙 집합, id는 그 안에서의 규칙 식별자입니다. 새 복합 식별자를 구버전 id 단독 접근과 혼동하지 마세요.'},
{title:'Token bucket / band / refill / rate limit',text:'버킷은 요청이 소비할 토큰을 가집니다. band는 용량과 시간창 등 제한 조건을 나타냅니다. 여러 band를 조합할 때 짧은 폭주 제한과 장기 한도를 각각 검증하세요. refill과 명시적 reset은 서로 다른 동작입니다.'},
{title:'Scope / key',text:'scope는 어떤 요청들을 묶을지 정의하고 key는 실제 버킷의 식별에 사용됩니다. IP·사용자·API key·복합 키의 선택은 공정성, 보안 및 cardinality에 영향을 줍니다.'},
{title:'Configuration reference',text:'프로퍼티 기본값과 API signature는 선택한 릴리스의 소스를 기준으로 확인하세요. 개발 트랙과 발행 버전이 다를 수 있어 여기에서는 검증되지 않은 전체 설정표를 복제하지 않습니다.',links:[['Core 공식 소스','https://github.com/OpenFluxGate/fluxgate'],['Studio 공식 소스','https://github.com/OpenFluxGate/fluxgate-studio']]}
]},
{slug:'releases',label:'버전 상태',eyebrow:'RELEASE STATUS',title:'FluxGate 릴리스와 다운로드',intro:'설치할 구성요소에 맞는 0.5.0 파일과 안내를 선택하세요.',sections:[
{title:'Core v0.5.0 · 2026-11-20',text:'GitHub 릴리스와 Maven Central에서 0.5.0을 받을 수 있습니다. Maven 또는 Gradle로 설치할 때는 groupId io.github.openfluxgate와 버전 0.5.0을 사용하세요.',links:[['GitHub 릴리스',coreRelease],['한국어 릴리스 안내',coreDocs+'/release-0.5.0.ko.md'],['Maven / Gradle 설치','/docs/start/']]},
{title:'Maven Central에서 다운로드',text:'parent POM과 모듈별 JAR입니다. Spring 앱에서는 Boot 버전에 맞는 스타터 하나를 선택하세요. Envoy 외부 인가 서비스는 별도 JAR로 제공됩니다.',links:mavenFiles},
{
  title:'Studio v0.5.0 · 2026-11-20',
  text:'직접 호스팅용 Admin API와 웹 UI를 같은 릴리스에서 받으세요. Docker Compose와 한·영 설치 설명서는 소스 압축 파일에 들어 있습니다.',
  links:[['Studio GitHub 릴리스',studioRelease],['Admin API (ZIP)',studioFiles.api],['웹 UI (ZIP)',studioFiles.ui],['설치 소스 (tar.gz)',studioFiles.source],['SHA256SUMS',studioFiles.checksums],['Studio 설치 및 공개 데모','/docs/studio/']]
},
{title:'0.3.8 · Redis 모듈 발행',text:'2026-11-17에 fluxgate-redis-ratelimiter 0.3.8이 발행됐습니다. 내장 standalone/cluster provider의 KEYS를 SCAN으로 교체하는 유지보수 릴리스입니다. 당시 Core, parent POM, Spring Boot starter는 0.3.7을 유지했습니다. 이 릴리스는 Redis 모듈만 갱신했습니다.',links:[['0.3.8 공식 릴리스 및 적용 방법','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.3.8']]},
{title:'0.3.8 적용 시 주의',text:'내장 provider는 Redis ACL에 SCAN 권한이 필요하며 KEYS fallback은 없습니다. 사용자 정의 provider나 애플리케이션 코드까지 KEYS가 제거됐다는 뜻은 아닙니다. SCAN은 원자적 snapshot이 아니고 목록 반환 API는 여전히 메모리를 사용합니다. 0.3.7로 롤백하면 기존 blocking KEYS 위험도 돌아옵니다. 이 패치는 포괄적인 보안 업데이트가 아니므로 기존 의존성의 별도 보안 평가가 필요합니다.'},
{title:'0.3.x · 기존 사용 환경',text:'기존 버전 사용자는 정확한 패치 버전과 발행된 아티팩트를 확인하세요. 0.3.7 호환성 실험 결과를 모든 0.3.x 버전에 일반화하지 않습니다. 별도로 진행되는 패치 작업의 발행 여부는 릴리스 기록에서 확인해야 합니다.'},
{title:'근거 확인',text:'Git tag, Maven 아티팩트, CI commit 및 운영 실행 파일은 각각 확인합니다. README의 버전 문자열이나 CI 성공 하나만으로 나머지를 추정하지 마세요.',links:[['Core releases','https://github.com/OpenFluxGate/fluxgate/releases'],['Core CI','https://github.com/OpenFluxGate/fluxgate/actions'],['Studio releases','https://github.com/OpenFluxGate/fluxgate-studio/releases']]}
]}
];

