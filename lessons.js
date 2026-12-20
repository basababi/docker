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
      whyHeading: 'Яагаад чухал вэ',
      terminalHeading: 'Терминал гаралт',
      modeGroupLabel: 'Тайлбарын горим',
      modeSimple: 'Энгийн',
      modeTech: 'Техникийн',
      labelSimple: 'Энгийнээр',
      labelAnalogy: 'Зүйрлэл',
      labelHappening: 'Юу болж байна',
      labelSay: 'Хэлэх өгүүлбэр',
      techCollapseTitle: 'Техникийн дэлгэрэнгүй',
      simpleCollapseTitle: 'Энгийн тайлбар',
      analogyNote: 'Зүйрлэл нь ойлгоход туслах төдий, яг ижил биш.',
      glossaryCloseLabel: 'Тайлбар хаах',
      glossaryDialogSuffix: 'тайлбар',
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
      terminalHeading: 'Terminal Output',
      modeGroupLabel: 'Explanation mode',
      modeSimple: 'Simple',
      modeTech: 'Technical',
      labelSimple: 'In Short',
      labelAnalogy: 'Analogy',
      labelHappening: 'What Is Happening',
      labelSay: 'Speaker Script',
      techCollapseTitle: 'Technical Details',
      simpleCollapseTitle: 'Simple Explanation',
      analogyNote: 'This analogy is only an aid to understanding, not an exact match.',
      glossaryCloseLabel: 'Close definition',
      glossaryDialogSuffix: 'definition',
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

  var GLOSSARY = {
    image: {
      mn: 'Container үүсгэхэд ашигладаг програм, тохиргоо, файлуудыг агуулсан өөрчлөгддөггүй бэлэн загвар.',
      en: 'A read-only template bundling an app, its dependencies, and files used to create containers.'
    },
    layer: {
      mn: 'Image-ийг бүрдүүлж буй тусдаа, дахин ашиглах боломжтой read-only давхаргуудын нэг.',
      en: 'One immutable, reusable filesystem slice stacked together to form an image.'
    },
    registry: {
      mn: 'Docker Hub гэх мэт container image-үүдийг хадгалж, татах ба байршуулах нийтийн эсвэл хувийн сан.',
      en: 'A remote store such as Docker Hub where container images are stored, pulled, and pushed.'
    },
    dockerd: {
      mn: 'CLI-ийн хүсэлтийг хүлээн авч image, container, сүлжээ, хадгалалтыг удирддаг Docker-ийн үндсэн daemon процесс.',
      en: 'The background Docker daemon that accepts CLI requests and manages images, containers, networks, and storage.'
    },
    containerd: {
      mn: 'Image татах, container-ийн амьдралын мөчлөгийг удирдаж runc руу даалгадаг завсрын runtime үйлчилгээ.',
      en: 'The core container runtime daemon that manages container lifecycles and delegates execution to runc.'
    },
    runc: {
      mn: 'Linux kernel дээр тусгаарлалт үүсгэж container-ийн процессыг бодитоор эхлүүлдэг хөнгөн OCI хэрэгсэл.',
      en: 'A lightweight OCI runtime CLI that configures Linux isolation and starts the container process.'
    },
    namespace: {
      mn: 'Container-ийг өөрийн тусдаа процесс, сүлжээ, файлтай мэт харагдуулдаг Linux kernel-ийн тусгаарлалтын механизм.',
      en: 'A Linux kernel isolation feature giving a container its own view of processes, networking, and mounts.'
    },
    cgroup: {
      mn: 'Container хэр хэмжээний CPU, RAM зэрэг нөөц ашиглахыг хязгаарлаж хянадаг Linux kernel-ийн механизм.',
      en: 'A Linux kernel mechanism that limits and accounts for resources like CPU and memory per container.'
    },
    bridge: {
      mn: 'Хост доторх container-уудыг хооронд нь болон хосттой холбодог docker0 гэх мэт виртуал сүлжээний гүүр.',
      en: 'A virtual network switch (like docker0) connecting containers to each other and to the host.'
    },
    'port mapping': {
      mn: 'Хостын нэг port дээр ирсэн хүсэлтийг container-ийн дотоод port руу чиглүүлдэг сүлжээний дүрэм (-p HOST:CONTAINER).',
      en: 'A forwarding rule (-p HOST:CONTAINER) that routes traffic from a host port to a container port.'
    },
    overlay2: {
      mn: 'Олон read-only layer ба дээд read-write давхаргыг нэг файлын систем болгон нэгтгэж харуулдаг Docker-ийн storage driver.',
      en: "Docker's storage driver that merges read-only image layers with a writable container layer into one view."
    }
  };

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
          simple: {
            mn: 'Та command бичихэд docker CLI зөвхөн захиалга илгээнэ.',
            en: 'When you run a command, the docker CLI only sends the order.'
          },
          analogy: {
            mn: 'Захиалгын хуудсаа менежерт өгч байна.',
            en: 'Handing your order slip to the manager.'
          },
          happening: {
            mn: 'docker CLI өөрөө container ажиллуулдаггүй. Энэ нь "nginx:alpine-аас web нэртэй container үүсгэ, 8080 port нээ" гэсэн хүсэлтийг dockerd (Docker-ийн үндсэн ажилчин) руу илгээнэ.',
            en: 'The docker CLI does not run containers itself. It sends the request to dockerd (Docker’s main worker) to create container "web" from nginx:alpine and open port 8080.'
          },
          simpleWhy: {
            mn: 'Хүсэлт илгээгч ба гүйцэтгэгч тусдаа тул Docker-ийг алсаас ч удирдаж болдог.',
            en: 'Because sender and worker are separate, you can control Docker remotely too.'
          },
          say: {
            mn: '"docker command бол зөвхөн удирдлага. Жинхэнэ ажлыг dockerd хийдэг."',
            en: '"The docker command is just the remote control. dockerd does the real work."'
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
          simple: {
            mn: 'dockerd өөрийн агуулахад nginx:alpine байгаа эсэхийг хардаг.',
            en: 'dockerd checks if nginx:alpine is already in local storage.'
          },
          analogy: {
            mn: 'Менежер хөргөгчөө нээж жор, түүхий эд байгаа эсэхийг шалгана.',
            en: 'The manager opens the fridge to check for the recipe and ingredients.'
          },
          happening: {
            mn: 'dockerd локал image-ийн сангаасаа (компьютер дээр хадгалсан загварууд) nginx:alpine хайна. Одоогоор олдохгүй байна.',
            en: 'dockerd searches the local image store (templates saved on your computer) for nginx:alpine. Nothing matches yet.'
          },
          simpleWhy: {
            mn: 'Image локал дээр байвал татахгүй тул дараагийн удаа container хоромхон зуур асна.',
            en: 'If the image is local, Docker skips downloading and starts the container instantly.'
          },
          say: {
            mn: '"Эхлээд өөрийн компьютер дээрх image-ээс хайдаг, байхгүй бол гаднаас татна."',
            en: '"It checks local images first, and only downloads if missing."'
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
          simple: {
            mn: 'Байхгүй image-ийг Docker Hub-аас 7 хэсгээр нь татна.',
            en: 'Downloads the missing image from Docker Hub in 7 parts.'
          },
          analogy: {
            mn: 'Нийлүүлэгчээс жор болон түүхий эдийг хэсэг хэсгээр нь авчирна.',
            en: 'Bringing recipe and ingredients in pieces from the supplier.'
          },
          happening: {
            mn: 'dockerd Docker Hub (registry: image-ийн нийтийн сан) руу очиж image-ийн manifest-ийг уншина. Image нь нэг том файл биш, 7 layer (давхарга) бүхий. Layer бүрийг тусад нь татна.',
            en: 'dockerd goes to Docker Hub (registry: public image store) and reads the image manifest. The image is not one big file, it has 7 layer slices downloaded separately.'
          },
          simpleWhy: {
            mn: 'Өмнө татсан layer-ийг дахин татдаггүй тул хурдан, диск хэмнэнэ.',
            en: 'Already downloaded layers are reused, saving both time and disk space.'
          },
          say: {
            mn: '"Image бол нэг файл биш, давхаргуудын багц. Аль хэдийн байгаа давхаргыг дахин татдаггүй."',
            en: '"An image is not one file, it is a stack of layers. Existing layers are never downloaded twice."'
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
          simple: {
            mn: 'Давхаргуудыг дарааллаар нь овоолж нэг бүхэл болгоно.',
            en: 'Stacks the layers in order into one unified view.'
          },
          analogy: {
            mn: 'Түүхий эдийг тавиур дээр дарааллаар нь байрлуулна.',
            en: 'Placing the ingredients in order on the kitchen shelf.'
          },
          happening: {
            mn: 'Layer-ууд overlay2 (давхаргуудыг нэг файлын систем шиг харуулдаг Docker-ийн механизм) дээр зөвхөн унших (read-only) төлөвтэй байрлана. Дээр нь container-д зориулсан бичигдэх давхарга нэмэгдэнэ.',
            en: 'Each layer is placed read-only on overlay2 (Docker’s mechanism showing layers as one filesystem). A writable layer for the container is added on top.'
          },
          simpleWhy: {
            mn: 'Image өөрчлөгддөггүй тул нэг image-ээс олон container хамт асаж болно.',
            en: 'Because the image never changes, many containers can safely share it.'
          },
          say: {
            mn: '"Image-ийн давхарга унших зөвхөн, container өөрийн бичигдэх давхаргатай."',
            en: '"Image layers are read-only; each container gets its own writable top layer."'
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
          simple: {
            mn: 'Container бол тусгаарлагдсан тусдаа процесс.',
            en: 'A container is an isolated standalone process.'
          },
          analogy: {
            mn: 'Тогооч өөрийн тусдаа тогооны булан бэлдэж хоолыг эхлүүлнэ.',
            en: 'The chef prepares a separate kitchen station and starts cooking.'
          },
          happening: {
            mn: 'dockerd containerd-д даалгана. runc нь namespace (өөрийн процесс, сүлжээ, файл харуулдаг тусгаарлалт) болон cgroup (CPU, RAM-ийн дээд хэмжээ) үүсгэж nginx процессыг эхлүүлнэ.',
            en: 'dockerd delegates to containerd. runc creates a namespace (isolation for its own processes, network, and files) and cgroup (CPU and RAM limits), then starts nginx.'
          },
          simpleWhy: {
            mn: 'Container нь тусдаа компьютер (VM) биш, хостын kernel-ийг хуваалцдаг тул хөнгөн, хурдан.',
            en: 'It shares the host kernel instead of booting a VM, keeping it light and fast.'
          },
          say: {
            mn: '"Container бол жижиг виртуал машин биш, тусгаарласан хүрээлэлд ажиллаж буй нэг процесс."',
            en: '"A container is not a tiny virtual machine; it is one process inside an isolated boundary."'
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
          simple: {
            mn: 'Container хаяг авч, 8080 цонх нь 80 руу холбогдоно.',
            en: 'The container gets an address, linking window 8080 to 80.'
          },
          analogy: {
            mn: 'Хоолонд хаяг өгч, хүргэлтийн цонхыг нээнэ.',
            en: 'Giving the dish a station address and opening the delivery window.'
          },
          happening: {
            mn: 'Container docker0 bridge сүлжээнд холбогдож өөрийн IP хаяг авна. -p 8080:80 нь "хостын 8080 port-д ирсэн хүсэлтийг container-ийн 80 port руу дамжуул" гэсэн дүрэм (port mapping).',
            en: 'The container joins the docker0 bridge network and gets its own IP address. -p 8080:80 is a rule forwarding requests from host port 8080 to container port 80 (port mapping).'
          },
          simpleWhy: {
            mn: 'Port нээхгүй бол container дотор ажиллаж байсан ч гаднаас хандаж болохгүй.',
            en: 'Without opening a port, a running container cannot be reached from outside.'
          },
          say: {
            mn: '"Зүүн тал нь хост, баруун тал нь container доторх port."',
            en: '"Left side is the host port; right side is the port inside the container."'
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
          simple: {
            mn: 'Container ажиллаж, браузераар хандах боломжтой боллоо.',
            en: 'The container is running and reachable from your browser.'
          },
          analogy: {
            mn: 'Хоол бэлэн, захиалгын дугаар гарлаа.',
            en: 'The dish is ready and your order number is printed.'
          },
          happening: {
            mn: 'CLI container ID хэвлэнэ. -d гэсэн тул terminal тэр даруй чөлөөлөгдөнө. localhost:8080 руу хандахад nginx-ийн хуудас гарна.',
            en: 'The CLI prints the container ID. Because of -d, the terminal frees up right away. Opening localhost:8080 returns the nginx page.'
          },
          simpleWhy: {
            mn: 'Container нь доторх үндсэн процесс ажиллаж байх хүртэл амьд, процесс дуусвал container зогсоно.',
            en: 'A container lives as long as its main process runs; when it exits, the container stops.'
          },
          say: {
            mn: '"docker run гэдэг нь татах, үүсгэх, асаах гурвыг нэг дор хийдэг."',
            en: '"docker run does all three at once: pull, create, and start."'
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
    GLOSSARY: GLOSSARY,
    LESSONS: LESSONS
  };
})(window);
