/* Docker Explorer — Bilingual UI strings, schematic nodes, and Lesson 1 data */
(function (global) {
  'use strict';

  var UI = {
    mn: {
      skipLink: 'Гол хэсэг рүү алгасах',
      brandSubtitle: 'Container ажиллах урсгалын тайлбар',
      lessonSelectLabel: 'Хичээл сонгох',
      sidebarHeading: 'Хичээл ба алхмууд',
      diagramHeading: 'Архитектурын урсгал',
      detailsHeading: 'Алхмын дэлгэрэнгүй',
      eventsHeading: 'Үйл явдлын бүртгэл',
      whyHeading: 'Яагаад чухал вэ?',
      examHeading: 'Шалгалтын асуулт',
      examShow: 'Хариултыг харах',
      examHide: 'Хариултыг нуух',
      terminalHeading: 'Терминал гаралт',
      btnPrev: 'Өмнөх',
      btnPlay: 'Тоглуулах',
      btnPause: 'Түр зогсоох',
      btnNext: 'Дараах',
      btnReset: 'Эхлэх',
      legendApi: 'API',
      legendPull: 'Layer / Pull',
      legendData: 'Traffic',
      legendError: 'Error',
      eventsSuffix: 'үйл явдал',
      eventsSingular: 'үйл явдал',
      thNo: 'No.',
      thTime: 'Time',
      thRoute: 'Route',
      thSource: 'Source',
      thDest: 'Destination',
      thComp: 'Component',
      thInfo: 'Info',
      thSize: 'Size',
      kindLabels: {
        api: 'API / УДИРДЛАГА',
        pull: 'IMAGE / LAYER',
        data: 'СҮЛЖЭЭНИЙ УРСГАЛ',
        error: 'АЛДАА',
        warn: 'АНХААРУУЛГА'
      },
      layoutLabels: {
        wide: 'WIDE',
        tall: 'TALL'
      }
    },
    en: {
      skipLink: 'Skip to main diagram',
      brandSubtitle: 'Container Runtime Visualizer',
      lessonSelectLabel: 'Select lesson',
      sidebarHeading: 'Lessons & Steps',
      diagramHeading: 'Architecture Flow',
      detailsHeading: 'Step Details',
      eventsHeading: 'Event Log',
      whyHeading: 'Why It Matters',
      examHeading: 'Exam Check',
      examShow: 'Show Answer',
      examHide: 'Hide Answer',
      terminalHeading: 'Terminal Output',
      btnPrev: 'Prev',
      btnPlay: 'Play',
      btnPause: 'Pause',
      btnNext: 'Next',
      btnReset: 'Reset',
      legendApi: 'API',
      legendPull: 'Layer / Pull',
      legendData: 'Traffic',
      legendError: 'Error',
      eventsSuffix: 'events',
      eventsSingular: 'event',
      thNo: 'No.',
      thTime: 'Time',
      thRoute: 'Route',
      thSource: 'Source',
      thDest: 'Destination',
      thComp: 'Component',
      thInfo: 'Info',
      thSize: 'Size',
      kindLabels: {
        api: 'API / CONTROL',
        pull: 'IMAGE / LAYER',
        data: 'LIVE TRAFFIC',
        error: 'ERROR',
        warn: 'WARNING'
      },
      layoutLabels: {
        wide: 'WIDE',
        tall: 'TALL'
      }
    }
  };

  var NODES = [
    {
      id: 'cli',
      label: { mn: 'CLI', en: 'CLI' },
      shortLabel: { mn: 'CLI', en: 'CLI' },
      sub: { mn: 'docker client', en: 'docker client' },
      shortSub: { mn: 'client', en: 'client' },
      icon: 'cli'
    },
    {
      id: 'dockerd',
      label: { mn: 'dockerd', en: 'dockerd' },
      shortLabel: { mn: 'dockerd', en: 'dockerd' },
      sub: { mn: 'daemon · API', en: 'daemon · API' },
      shortSub: { mn: 'daemon', en: 'daemon' },
      icon: 'daemon'
    },
    {
      id: 'registry',
      label: { mn: 'Registry', en: 'Registry' },
      shortLabel: { mn: 'Registry', en: 'Registry' },
      sub: { mn: 'Docker Hub', en: 'Docker Hub' },
      shortSub: { mn: 'Hub', en: 'Hub' },
      icon: 'registry'
    },
    {
      id: 'volume',
      label: { mn: 'Volume / overlay2', en: 'Volume / overlay2' },
      shortLabel: { mn: 'Volume/FS', en: 'Volume/FS' },
      sub: { mn: 'storage · layers', en: 'storage · layers' },
      shortSub: { mn: 'overlay2', en: 'overlay2' },
      icon: 'storage'
    },
    {
      id: 'runtime',
      label: { mn: 'containerd / runc', en: 'containerd / runc' },
      shortLabel: { mn: 'containerd', en: 'containerd' },
      sub: { mn: 'OCI runtime', en: 'OCI runtime' },
      shortSub: { mn: 'runc', en: 'runc' },
      icon: 'runtime'
    },
    {
      id: 'network',
      label: { mn: 'Network', en: 'Network' },
      shortLabel: { mn: 'Network', en: 'Network' },
      sub: { mn: 'docker0 · 8080:80', en: 'docker0 · 8080:80' },
      shortSub: { mn: 'docker0', en: 'docker0' },
      icon: 'network'
    },
    {
      id: 'container',
      label: { mn: 'Container', en: 'Container' },
      shortLabel: { mn: 'Container', en: 'Container' },
      sub: { mn: 'web · nginx', en: 'web · nginx' },
      shortSub: { mn: 'web :80', en: 'web :80' },
      icon: 'container'
    }
  ];

  // Topology edges drawn statically as schematic tracks
  var LINKS = [
    ['cli', 'dockerd'],
    ['dockerd', 'registry'],
    ['dockerd', 'volume'],
    ['dockerd', 'runtime'],
    ['dockerd', 'network'],
    ['runtime', 'container'],
    ['network', 'container'],
    ['volume', 'container']
  ];

  var LESSONS = [
    {
      id: 'run',
      title: {
        mn: '1. docker run ажиллах дараалал',
        en: '1. How docker run Works'
      },
      command: 'docker run -d --name web -p 8080:80 nginx:alpine',
      steps: [
        {
          title: {
            mn: 'CLI ХҮСЭЛТ',
            en: 'CLI REQUEST'
          },
          summary: {
            mn: 'docker CLI command-ыг задалж, docker.sock-оор dockerd руу API хүсэлт илгээнэ (POST /containers/create).',
            en: 'The docker CLI parses flags and sends an API request over docker.sock to dockerd (POST /containers/create).'
          },
          detail: {
            mn: 'docker CLI нь зөвхөн хэрэглэгчтэй харилцдаг client програм юм. -d (background), --name web, -p 8080:80 болон nginx:alpine параметрийг JSON бүтэц болгон /var/run/docker.sock Unix socket-оор dockerd daemon-ий REST API руу дамжуулна.',
            en: 'The docker CLI is purely a client binary. It serializes -d (detached), --name web, -p 8080:80, and nginx:alpine into JSON and sends an HTTP request to dockerd via /var/run/docker.sock.'
          },
          whyItMatters: {
            mn: 'docker run = pull (хэрэгтэй бол) + create + start. CLI өөрөө container ажиллуулдаггүй тул DOCKER_HOST-оор алсын сервер дээрх dockerd-ийг ч удирдаж болдог.',
            en: 'docker run = pull (if missing) + create + start. Because the CLI does not run containers itself, pointing DOCKER_HOST to a remote daemon works identically.'
          },
          examQuestion: {
            question: {
              mn: 'docker CLI болон dockerd хоорондоо анхдагчаар ямар сувгаар харилцдаг вэ?',
              en: 'What default transport channel connects the docker CLI and dockerd?'
            },
            answer: {
              mn: '/var/run/docker.sock Unix domain socket-оор HTTP REST API ашиглан харилцана.',
              en: 'HTTP REST API over the /var/run/docker.sock Unix domain socket.'
            }
          },
          activeNodes: ['cli', 'dockerd'],
          nodeStates: { cli: 'active', dockerd: 'active' },
          packet: {
            from: 'cli',
            to: 'dockerd',
            label: 'POST /containers/create',
            shortLabel: 'POST /create',
            kind: 'api'
          },
          terminal:
            '$ docker run -d --name web -p 8080:80 nginx:alpine\n' +
            '> POST /v1.47/containers/create?name=web HTTP/1.1\n' +
            '> Host: docker.sock\n' +
            '> {"Image":"nginx:alpine","ExposedPorts":{"80/tcp":{}}}',
          events: [
            {
              no: 1,
              time: '0.00s',
              source: 'CLI',
              destination: 'dockerd',
              component: 'docker.sock',
              info: {
                mn: 'POST /containers/create?name=web',
                en: 'POST /containers/create?name=web'
              },
              size: '412 B',
              kind: 'api'
            }
          ]
        },
        {
          title: {
            mn: 'IMAGE ШАЛГАХ',
            en: 'LOCAL IMAGE CHECK'
          },
          summary: {
            mn: 'dockerd image локал дээр байгаа эсэхийг шалгана. nginx:alpine олдсонгүй.',
            en: 'dockerd checks the local image store. nginx:alpine is not found locally.'
          },
          detail: {
            mn: 'dockerd нь локал хадгалалт (/var/lib/docker/overlay2 болон image metadata сан)-д docker.io/library/nginx:alpine manifest байгаа эсэхийг шалгана. Олдоогүй тул анхааруулга хэвлээд registry-ээс татах алхам руу шилжинэ.',
            en: 'dockerd queries local metadata and /var/lib/docker/overlay2 for docker.io/library/nginx:alpine. Finding no local match, it logs a miss and prepares to pull from the registry.'
          },
          whyItMatters: {
            mn: 'Хэрэв image локал дээр өмнө нь татагдсан байсан бол сүлжээний сааталгүй шууд container үүсгэлт рүү ордог.',
            en: 'When an image is already cached locally, Docker skips the registry pull completely and starts the container in milliseconds.'
          },
          examQuestion: {
            question: {
              mn: 'Локал дээр image байхгүй үед docker run алдаа заагаад зогсох уу?',
              en: 'Does docker run fail and exit if the image is not present locally?'
            },
            answer: {
              mn: 'Үгүй. dockerd локал дээр байхгүйг мэдэгдээд автоматаар registry-ээс image pull хийнэ.',
              en: 'No. dockerd prints "Unable to find image locally" and automatically pulls it from the registry.'
            }
          },
          activeNodes: ['dockerd', 'volume'],
          nodeStates: { dockerd: 'active', volume: 'warn' },
          packet: {
            from: 'dockerd',
            to: 'volume',
            label: 'Image lookup: MISS',
            shortLabel: 'MISS (404)',
            kind: 'api'
          },
          terminal:
            "Unable to find image 'nginx:alpine' locally\n" +
            'dockerd: local image index miss -> pulling from registry',
          events: [
            {
              no: 2,
              time: '0.02s',
              source: 'dockerd',
              destination: 'overlay2',
              component: 'Image Store',
              info: {
                mn: 'nginx:alpine локал дээр олдсонгүй (404)',
                en: 'nginx:alpine not found locally (404)'
              },
              size: '—',
              kind: 'warn'
            }
          ]
        },
        {
          title: {
            mn: 'REGISTRY-ЭЭС ТАТАХ',
            en: 'PULL FROM REGISTRY'
          },
          summary: {
            mn: 'dockerd Docker Hub-аас image-ийн manifest болон layer-уудыг татна (7 layer).',
            en: 'dockerd pulls the image manifest and 7 layers from Docker Hub.'
          },
          detail: {
            mn: 'dockerd нь registry-1.docker.io руу HTTPS-ээр хандаж nginx:alpine-ийн manifest-ийг уншина. Дараа нь 7 тусдаа layer-ийг (2059805b74b5, f4ebd0cf1851, 430378e043df, a9c6fa43bf1a, efd59dbee6cb, d72716520005, 1dbf173d44d8) татаж авна. Нийт контент хэмжээ 29.7 MB.',
            en: 'dockerd contacts registry-1.docker.io over HTTPS, fetches the manifest for nginx:alpine, and downloads its 7 layers (2059805b74b5 through 1dbf173d44d8). Total content size is 29.7 MB.'
          },
          whyItMatters: {
            mn: 'Image нь нэг цул файл биш, олон жижиг layer-ийн багц. Ижил суурь layer-тай өөр image татахад давхардсан хэсгийг дахин татдаггүй.',
            en: 'Images are layered, not monolithic blobs. Another image sharing the same base layers reuses them without re-downloading.'
          },
          examQuestion: {
            question: {
              mn: 'Энэ lab-д nginx:alpine image нийт хэдэн layer, хэдэн MB контентоор татагдсан бэ?',
              en: 'In this lab trace, how many layers and total content size were pulled for nginx:alpine?'
            },
            answer: {
              mn: 'Нийт 7 layer, 29.7 MB контент хэмжээтэй татагдсан.',
              en: '7 layers totaling 29.7 MB of content size.'
            }
          },
          activeNodes: ['registry', 'dockerd'],
          nodeStates: { registry: 'pull', dockerd: 'pull' },
          packet: {
            from: 'registry',
            to: 'dockerd',
            label: '7 layers · 29.7 MB',
            shortLabel: '7 layers 29.7MB',
            kind: 'pull'
          },
          terminal:
            'alpine: Pulling from library/nginx\n' +
            '2059805b74b5: Pull complete\n' +
            'f4ebd0cf1851: Pull complete\n' +
            '430378e043df: Pull complete\n' +
            'a9c6fa43bf1a: Pull complete\n' +
            'efd59dbee6cb: Pull complete\n' +
            'd72716520005: Pull complete\n' +
            '1dbf173d44d8: Pull complete\n' +
            'Digest: sha256:nginx-alpine-manifest (29.7 MB content)',
          events: [
            {
              no: 3,
              time: '0.18s',
              source: 'dockerd',
              destination: 'Registry',
              component: 'HTTPS / OCI',
              info: {
                mn: 'GET /v2/library/nginx/manifests/alpine',
                en: 'GET /v2/library/nginx/manifests/alpine'
              },
              size: '—',
              kind: 'api'
            },
            {
              no: 4,
              time: '1.42s',
              source: 'Registry',
              destination: 'dockerd',
              component: 'Image Pull',
              info: {
                mn: '7 layer татлаа (2059805b74b5 .. 1dbf173d44d8)',
                en: 'Pulled 7 layers (2059805b74b5 .. 1dbf173d44d8)'
              },
              size: '29.7 MB',
              kind: 'pull'
            }
          ]
        },
        {
          title: {
            mn: 'LAYER ЗАДЛАХ',
            en: 'UNPACK LAYERS'
          },
          summary: {
            mn: 'Layer-ууд overlay2 файлын системд read-only давхарга болж байрлана.',
            en: 'Layers are unpacked into the overlay2 filesystem as read-only layers.'
          },
          detail: {
            mn: 'Татагдсан 7 layer задарч /var/lib/docker/overlay2 санд read-only (lowerdir) давхаргууд болж хадгалагдана (диск дээр нийт 103 MB). Container асах үед хамгийн дээр нь нимгэн read-write давхарга (upperdir) нэмж нэгдсэн файлын систем (merged) үүсгэнэ.',
            en: 'The 7 compressed layers are extracted into /var/lib/docker/overlay2 as read-only lowerdir layers (103 MB on disk). A thin read-write upperdir is mounted on top for the container.'
          },
          whyItMatters: {
            mn: 'Read-only давхаргуудыг олон container дундаа хуваалцаж чаддаг тул 10 ширхэг nginx container асаасан ч 103 MB нь 10 дахин үржигдэхгүй.',
            en: 'Because lower layers are immutable and shared, running 10 nginx containers does not duplicate the 103 MB base files 10 times.'
          },
          examQuestion: {
            question: {
              mn: 'Container дотор файл шинээр үүсгэхэд image-ийн үндсэн layer өөрчлөгдөх үү?',
              en: 'When a file is written inside a container, does it modify the image read-only layers?'
            },
            answer: {
              mn: 'Үгүй. Өөрчлөлт зөвхөн container-ийн дээд талын read-write (upperdir) давхаргад бичигдэнэ.',
              en: 'No. Writes go only to the container writable upperdir via copy-on-write.'
            }
          },
          activeNodes: ['dockerd', 'volume'],
          nodeStates: { dockerd: 'pull', volume: 'pull' },
          packet: {
            from: 'dockerd',
            to: 'volume',
            label: 'overlay2 · 103 MB disk',
            shortLabel: 'overlay2 103MB',
            kind: 'pull'
          },
          terminal:
            'Status: Downloaded newer image for nginx:alpine\n' +
            'overlay2: unpacked 7 RO layers (29.7 MB -> 103 MB on disk)\n' +
            'overlay2: prepared container RW upperdir for "web"',
          events: [
            {
              no: 5,
              time: '2.10s',
              source: 'dockerd',
              destination: 'overlay2',
              component: 'Storage Driver',
              info: {
                mn: '7 read-only layer задалж байрлуулав',
                en: 'Unpacked 7 read-only layers on disk'
              },
              size: '103 MB',
              kind: 'pull'
            }
          ]
        },
        {
          title: {
            mn: 'CONTAINER ҮҮСГЭХ',
            en: 'CREATE & START CONTAINER'
          },
          summary: {
            mn: 'dockerd containerd-д даалгана, runc namespace болон cgroup үүсгэж container-ийн процессыг эхлүүлнэ.',
            en: 'dockerd instructs containerd; runc creates namespaces and cgroups and starts the container process.'
          },
          detail: {
            mn: 'dockerd gRPC-ээр containerd-д даалгавар өгнө. containerd OCI тохиргооны багц бэлдэж runc-ийг ажиллуулснаар хостын цөм (kernel) дээр тусгаарлагдсан namespace (PID, NET, MNT, UTS, IPC) ба cgroup хязгаарлалт үүсэж, nginx процесс container-ийн PID 1 болж асна.',
            en: 'dockerd calls containerd over gRPC. containerd invokes runc to configure Linux namespaces (PID, NET, MNT, UTS, IPC) and cgroups, then spawns the nginx process as PID 1 inside the container.'
          },
          whyItMatters: {
            mn: 'Container бол тусдаа OS эсвэл VM биш — хостын цөмийг хуваалцаж, namespace ба cgroup-оор тусгаарлагдсан энгийн Linux процесс юм.',
            en: 'A container is not a virtual machine; it is an isolated host Linux process guarded by kernel namespaces and cgroups.'
          },
          examQuestion: {
            question: {
              mn: 'namespace болон cgroup хоёрын үүргийн ялгаа юу вэ?',
              en: 'What is the difference between Linux namespaces and cgroups?'
            },
            answer: {
              mn: 'namespace нь юу харж чадахыг (процесс, сүлжээ, файл) тусгаарлана; cgroup нь хэдий хэмжээний нөөц (CPU, RAM) ашиглахыг хязгаарлана.',
              en: 'Namespaces isolate what a process can see; cgroups limit how much CPU, memory, and I/O it can use.'
            }
          },
          activeNodes: ['dockerd', 'runtime', 'container'],
          nodeStates: { dockerd: 'active', runtime: 'active', container: 'active' },
          packet: {
            from: 'dockerd',
            via: 'runtime',
            to: 'container',
            label: 'ns + cgroup -> PID 1',
            shortLabel: 'ns+cgroup->PID1',
            kind: 'api'
          },
          terminal:
            'containerd: creating task "web" via containerd-shim-runc-v2\n' +
            'runc: isolated namespaces [pid, net, mnt, ipc, uts]\n' +
            'runc: attached cgroup v2 limits -> exec nginx -g "daemon off;"',
          events: [
            {
              no: 6,
              time: '2.25s',
              source: 'dockerd',
              destination: 'containerd',
              component: 'gRPC / Shim',
              info: {
                mn: 'Container "web" үүсгэж эхлүүлэх хүсэлт',
                en: 'Create & start task for container "web"'
              },
              size: '—',
              kind: 'api'
            },
            {
              no: 7,
              time: '2.31s',
              source: 'runc',
              destination: 'Container',
              component: 'Kernel OCI',
              info: {
                mn: 'namespace + cgroup үүсгэж nginx эхлүүлэв',
                en: 'Created namespaces/cgroups, started nginx'
              },
              size: '—',
              kind: 'api'
            }
          ]
        },
        {
          title: {
            mn: 'СҮЛЖЭЭ, PORT',
            en: 'NETWORK & PORT MAP'
          },
          summary: {
            mn: 'Container docker0 bridge сүлжээнд холбогдож IP авна. Хостын 8080 нь container-ийн 80 руу чиглэнэ.',
            en: 'Container joins the docker0 bridge network and gets an IP. Host port 8080 forwards to container port 80.'
          },
          detail: {
            mn: 'dockerd-ийн libnetwork модуль veth интерфэйс үүсгэж container-ийн сүлжээний namespace-ийг docker0 bridge-д залгана (жишээ IP: 172.17.0.2). -p 8080:80 тугийн дагуу iptables дээр DNAT дүрэм үүсэж, хостын 8080 порт руу ирсэн урсгалыг container-ийн 80 руу чиглүүлнэ.',
            en: 'libnetwork creates a veth pair attaching the container network namespace to the docker0 bridge (e.g., 172.17.0.2) and installs iptables DNAT rules mapping host :8080 to container :80.'
          },
          whyItMatters: {
            mn: '-p 8080:80 заагаагүй бол nginx container дотроо 80 дээр ажилласан ч гаднаас болон хостоос localhost:8080-аар холбогдох боломжгүй.',
            en: 'Without -p 8080:80, nginx listens only inside its isolated namespace and is unreachable from host ports.'
          },
          examQuestion: {
            question: {
              mn: '-p 8080:80 дээр аль нь хостын порт, аль нь container-ийн порт вэ?',
              en: 'In -p 8080:80, which port belongs to the host and which belongs to the container?'
            },
            answer: {
              mn: '8080 нь хостын порт, 80 нь container доторх порт (HOST:CONTAINER дарааллаар бичигдэнэ).',
              en: '8080 is the host port and 80 is the container port (HOST:CONTAINER).'
            }
          },
          activeNodes: ['dockerd', 'network', 'container'],
          nodeStates: { dockerd: 'active', network: 'active', container: 'active' },
          packet: {
            from: 'dockerd',
            via: 'network',
            to: 'container',
            label: 'docker0 · 8080 -> 80',
            shortLabel: 'docker0 8080->80',
            kind: 'api'
          },
          terminal:
            'network: attached veth to bridge "docker0" (172.17.0.2/16)\n' +
            'iptables: DNAT tcp dpt:8080 -> 172.17.0.2:80',
          events: [
            {
              no: 8,
              time: '2.36s',
              source: 'dockerd',
              destination: 'Network',
              component: 'docker0 bridge',
              info: {
                mn: 'IP 172.17.0.2 оноож 8080->80 NAT тохируулав',
                en: 'Assigned 172.17.0.2, mapped host 8080 -> 80'
              },
              size: '—',
              kind: 'api'
            }
          ]
        },
        {
          title: {
            mn: 'АЖИЛЛАЖ БАЙНА',
            en: 'RUNNING & SERVING'
          },
          summary: {
            mn: 'CLI container ID-г хэвлэнэ. curl localhost:8080 нь nginx-ийн хуудсыг буцаана.',
            en: 'CLI prints the container ID. curl localhost:8080 returns the nginx welcome page.'
          },
          detail: {
            mn: 'dockerd шинэ container-ийн 64 тэмдэгт ID-г CLI руу буцааснаар команд дуусаж, -d горимын дагуу web container ард хэвийн ажилласаар үлдэнэ. curl localhost:8080 илгээхэд docker0 bridge ба 8080->80 чиглүүлэлтээр дамжин nginx HTTP/1.1 200 OK хариу буцаана.',
            en: 'dockerd returns the 64-char container ID to the CLI, which prints it and exits while the detached container stays running. A request to curl localhost:8080 traverses docker0 and gets HTTP 200 OK from nginx.'
          },
          whyItMatters: {
            mn: '-d (detached) туг нь терминалыг чөлөөлж үйлчилгээг background-д үлдээдэг; дараа нь docker ps болон docker logs web ашиглан шалгаж болно.',
            en: 'Detached mode (-d) frees your terminal while keeping the container alive in the background; check it anytime with docker ps or docker logs web.'
          },
          examQuestion: {
            question: {
              mn: 'docker run-д -d туг бичихгүй бол терминал ямар төлөвт орох вэ?',
              en: 'What happens to your terminal if you omit -d when running docker run?'
            },
            answer: {
              mn: 'CLI container-ийн гаралттай (foreground) холбогдож, container зогсох хүртэл терминал чөлөөлөгдөхгүй.',
              en: 'The CLI attaches to stdout/stderr in foreground mode and blocks until the container exits.'
            }
          },
          activeNodes: ['cli', 'dockerd', 'network', 'container'],
          nodeStates: { cli: 'data', dockerd: 'data', network: 'data', container: 'data' },
          packet: {
            from: 'network',
            to: 'container',
            label: ':8080 -> :80 200 OK',
            shortLabel: ':8080->:80 OK',
            kind: 'data'
          },
          terminal:
            '9f8c4a1d7e2b0c6381a5d902e4b7c12a8e41f56d9b02c741a31e5f80c2d49b17\n' +
            '$ curl -i localhost:8080\n' +
            'HTTP/1.1 200 OK\n' +
            'Server: nginx/1.27\n' +
            '<h1>Welcome to nginx!</h1>',
          events: [
            {
              no: 9,
              time: '2.40s',
              source: 'dockerd',
              destination: 'CLI',
              component: 'docker.sock',
              info: {
                mn: '200 OK — Container ID буцаав (detached)',
                en: '200 OK — Returned container ID (detached)'
              },
              size: '64 B',
              kind: 'data'
            },
            {
              no: 10,
              time: '2.65s',
              source: 'Network',
              destination: 'Container',
              component: '8080 -> 80',
              info: {
                mn: 'curl localhost:8080 -> HTTP 200 Welcome to nginx!',
                en: 'curl localhost:8080 -> HTTP 200 Welcome to nginx!'
              },
              size: '615 B',
              kind: 'data'
            }
          ]
        }
      ]
    }
  ];

  global.DOCKER_EXPLORER_DATA = {
    UI: UI,
    NODES: NODES,
    LINKS: LINKS,
    LESSONS: LESSONS
  };
})(window);
