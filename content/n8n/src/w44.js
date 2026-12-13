// n8n week 44 — Kubernetes, scaling and the month project.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex) => ({ h, p, ex });
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => B(x[0], x[1])), a, why });
module.exports = {
  level: B('خبير', 'Expert'),
  title: B('نظرة عامة على Kubernetes والتوسّع ومشروع الشهر', 'Overview: Kubernetes, scaling and the month project'),
  goal: B('تأخذ نظرة عامة على n8n فوق Kubernetes: المفاهيم الأساسية، وشكل نشر queue mode، والأسرار والإعدادات، وتوسيع الـ workers مع الطابور، وGitOps — وتعرف متى يكون Kubernetes مبالغة. هذا مدخل لا إتقان: تشغيل cluster في الإنتاج تخصص مستقل. وتسلّم مشروع الشهر الحادي عشر.',
          'Get an overview of n8n on Kubernetes: the basic concepts, what a queue-mode deployment looks like, secrets and settings, scaling workers with the queue, and GitOps — and learn when Kubernetes is overkill. This is an introduction, not mastery: running a production cluster is a speciality of its own. Then hand in the month 11 project.'),
  days: [
    { title: B('Kubernetes لماذا ومتى', 'Kubernetes: why and when'),
      goal: B('تفهم الأساسيات وتقرر بصراحة.', 'Understand the basics and decide honestly.'),
      learn: [
        L(B('المفاهيم', 'The concepts'),
          B('**kubernetes** يشغّل containers على مجموعة سيرفرات: **pod** (container أو أكثر)، وDeployment (يشغّل عدداً من نسخ pod ويحدّثها)، وService (عنوان ثابت للـ pods)، و**ingress** (الدخول من الإنترنت مع TLS)، وConfigMap وSecret (إعدادات وأسرار)، و**namespace** (فصل العملاء أو البيئات). أنت تصف «الحالة المطلوبة» وهو يحافظ عليها.', '**kubernetes** runs containers across a group of servers: a **pod** (one or more containers), a Deployment (a number of pod copies, updated for you), a Service (a stable address for pods), an **ingress** (entry from the internet with TLS), ConfigMap and Secret (settings and secrets), a **namespace** (separating clients or environments). You describe the «desired state» and it maintains it.'),
          'namespace n8n-clientA\n  Deployment n8n-main (1)      Deployment n8n-webhook (2)      Deployment n8n-worker (3–10, autoscaled)\n  Service n8n-main:5678         Service n8n-webhook:5678\n  Ingress n8n.client-a.com  →  /webhook/* → n8n-webhook · everything else → n8n-main\n  ConfigMap n8n-config · Secret n8n-secrets · external: managed Postgres + Redis'),
        L(B('متى يستحق؟', 'When is it worth it?'),
          B('Kubernetes قوي لكنه معقد: يحتاج إلى شخص يفهمه، ومراقبة، وتحديثات للـ cluster نفسه. يستحق عندما: يكون لديك عملاء كثيرون (namespace لكل واحد)، أو autoscaling حقيقي، أو يكون لدى الشركة cluster جاهز وفريق، أو متطلبات مؤسسية. لعميل واحد بحجم متوسط: Docker Compose على سيرفرين + managed DB أبسط وأرخص وأثبت.', 'Kubernetes is powerful but complex: it needs someone who understands it, monitoring, and updates to the cluster itself. Worth it when: many clients (a namespace each), real autoscaling, the company already has a cluster and a team, or enterprise requirements. For one mid-sized client: Docker Compose on two servers + a managed DB is simpler, cheaper and steadier.'),
          'choose Compose when: 1–3 clients · < ~300k runs/day · no in-house Kubernetes skills\nchoose Kubernetes when: 10+ isolated tenants · spiky load needing autoscaling · client mandates K8s · a platform team exists\nmanaged Kubernetes (GKE, EKS, AKS, DigitalOcean) — never run the control plane yourself for this'),
        L(B('managed Kubernetes', 'Managed Kubernetes'),
          B('**managed kubernetes** (DigitalOcean، GKE Autopilot، EKS، AKS) يدير الـ control plane والتحديثات؛ وأنت تدير الـ workloads. **node pool** = مجموعة سيرفرات بنفس المقاس (pool صغير للـ main والـ webhooks، وpool يكبر للـ workers). واجعل القواعد والـ Redis managed خارج الـ cluster — أبسط وآمن من statefulsets.', '**managed kubernetes** (DigitalOcean, GKE Autopilot, EKS, AKS) runs the control plane and upgrades; you manage the workloads. A **node pool** = a group of same-size servers (a small pool for main and webhooks, an autoscaling pool for workers). Keep databases and Redis managed outside the cluster — simpler and safer than StatefulSets.'),
          'doctl kubernetes cluster create n8n-prod --region fra1 \\\n  --node-pool "name=base;size=s-2vcpu-4gb;count=2" \\\n  --node-pool "name=workers;size=s-4vcpu-8gb;auto-scale=true;min-nodes=1;max-nodes=5"\n# Postgres + Redis: managed services in the same region, private network only')
      ],
      practice: [
        B('أنشئ cluster تجريبياً (kind أو k3d محلياً).', 'Create a test cluster (kind or k3d locally).'),
        B('شغّل pod n8n بسيطاً ونفّذ port-forward.', 'Run a simple n8n pod and port-forward to it.'),
        B('اكتب: Compose أم Kubernetes لعملائك ولماذا.', 'Write: Compose or Kubernetes for your clients, and why.'),
        B('تعرّف على أسعار managed Kubernetes عند مزوّدين.', 'Check managed Kubernetes prices at two providers.')
      ],
      words: [
        W('kubernetes', 'نظام تشغيل containers على سيرفرات كثيرة', 'a system running containers across many servers', 'The agency runs n8n on Kubernetes.'),
        W('pod', 'أصغر وحدة تشغيل في Kubernetes', 'the smallest runnable unit in Kubernetes', 'Each worker is a pod.'),
        W('ingress', 'بوابة الدخول من الإنترنت إلى الخدمات', 'the entry point from the internet to services', 'The ingress routes /webhook/*.'),
        W('namespace', 'مساحة منفصلة داخل الـ cluster', 'an isolated space inside the cluster', 'One namespace per client.'),
        W('managed kubernetes', 'Kubernetes يديره مزوّد', 'Kubernetes run by a provider', 'Use managed Kubernetes, not your own control plane.'),
        W('node pool', 'مجموعة سيرفرات بنفس المقاس في الـ cluster', 'a group of same-size servers in a cluster', 'Workers run in their own node pool.')
      ],
      read: [{ t: 'Kubernetes: Concepts overview', url: 'https://kubernetes.io/docs/concepts/overview/', what: B('اقرأ Objects.', 'Read Objects.') }, { t: 'kind: Quick start', url: 'https://kind.sigs.k8s.io/docs/user/quick-start/', what: B('cluster على جهازك.', 'A cluster on your machine.') }],
      challenge: B('اكتب «قرار المنصة» لوكالتك كـ ADR: Compose أم Kubernetes، بالأرقام (عدد العملاء، والتشغيلات، والفريق، والتكلفة الشهرية) — ومتى تعيد التقييم.', 'Write a «platform decision» ADR for your agency: Compose or Kubernetes, with numbers (clients, runs, team, monthly cost) — and when to revisit it.'),
      quiz: [
        Q(B('عميل واحد متوسط:', 'One mid-sized client:'), [['Compose + managed DB أبسط غالباً', 'Compose + a managed DB is usually simpler'], ['Kubernetes ضروري', 'Kubernetes is required'], ['سيرفر دون Docker', 'a server without Docker']], 0, B('بساطة.', 'Simplicity.')),
        Q(B('فصل 15 عميل في cluster واحد:', 'Separating 15 clients in one cluster:'), [['namespace لكل عميل', 'a namespace per client'], ['pod واحد للجميع', 'one pod for all'], ['مستحيل', 'impossible']], 0, B('عزل.', 'Isolation.')),
        Q(B('Postgres لـ n8n على Kubernetes:', 'Postgres for n8n on Kubernetes:'), [['managed خارج الـ cluster غالباً', 'usually managed, outside the cluster'], ['pod عادي دون volume', 'a plain pod without a volume'], ['غير ضروري', 'not needed']], 0, B('بيانات.', 'Data.'))
      ] },

    { title: B('نشر n8n', 'Deploying n8n'),
      goal: B('queue mode كامل على Kubernetes.', 'Full queue mode on Kubernetes.'),
      learn: [
        L(B('الإعدادات والأسرار', 'Config and secrets'),
          B('**configmap** للإعدادات العادية (EXECUTIONS_MODE، الـ hosts، الـ timezone)، و**secret object** للأسرار (مفتاح التشفير، وكلمات سر القاعدة وRedis). والأفضل: External Secrets Operator يجلبها من Vault (أسبوع 41). وSecret في Kubernetes هو base64 لا تشفير — فعّل encryption at rest في الـ cluster وقيّد من يقرؤه.', 'A **configmap** for ordinary settings (EXECUTIONS_MODE, hosts, timezone), and a **secret object** for secrets (the encryption key, database and Redis passwords). Better: the External Secrets Operator pulls them from Vault (week 41). A Kubernetes Secret is base64, not encryption — enable encryption at rest in the cluster and restrict who can read it.'),
          'apiVersion: v1\nkind: ConfigMap\nmetadata: { name: n8n-config, namespace: n8n-clienta }\ndata:\n  EXECUTIONS_MODE: "queue"\n  QUEUE_BULL_REDIS_HOST: "redis.private.example"\n  DB_TYPE: "postgresdb"\n  DB_POSTGRESDB_HOST: "pg.private.example"\n  GENERIC_TIMEZONE: "Africa/Cairo"\n  N8N_METRICS: "true"\n---\n# n8n-secrets (N8N_ENCRYPTION_KEY, DB_POSTGRESDB_PASSWORD, QUEUE_BULL_REDIS_PASSWORD)\n# created by External Secrets from Vault — never committed to Git'),
        L(B('الـ deployments', 'The deployments'),
          B('3 deployments من نفس الـ image بأوامر مختلفة: main (`n8n start`)، وwebhook (`n8n webhook`)، وworker (`n8n worker --concurrency=10`). كل واحد مع **resource requests**/**resource limits** (حتى يعرف Kubernetes أين يضعه ولا يستهلك السيرفر)، و**liveness probe** و**readiness probe** على `/healthz`.', 'Three deployments from the same image with different commands: main (`n8n start`), webhook (`n8n webhook`), worker (`n8n worker --concurrency=10`). Each with **resource requests** and **resource limits** (so Kubernetes knows where to place it and it cannot eat the server), and a **liveness probe** and **readiness probe** on `/healthz`.'),
          'apiVersion: apps/v1\nkind: Deployment\nmetadata: { name: n8n-worker, namespace: n8n-clienta }\nspec:\n  replicas: 3\n  selector: { matchLabels: { app: n8n, role: worker } }\n  template:\n    metadata: { labels: { app: n8n, role: worker } }\n    spec:\n      terminationGracePeriodSeconds: 90          # let running executions finish\n      containers:\n        - name: n8n\n          image: n8nio/n8n:1.112.4\n          args: ["worker", "--concurrency=10"]\n          envFrom: [{ configMapRef: { name: n8n-config } }, { secretRef: { name: n8n-secrets } }]\n          resources: { requests: { cpu: "500m", memory: "1Gi" }, limits: { memory: "2Gi" } }\n          livenessProbe: { httpGet: { path: /healthz, port: 5678 }, periodSeconds: 20 }'),
        L(B('Helm والـ ingress', 'Helm and the ingress'),
          B('بدل أن تكتب 10 ملفات YAML لكل عميل: **helm chart** (قالب مع قيم) — `values-clienta.yaml` يحتوي على الاختلافات فقط. والـ ingress مع **cert-manager** ينشئ شهادات Let’s Encrypt وحده، والقواعد: `/webhook/*` للـ webhook processors، والباقي للـ main (ومحمي بـ IP allowlist).', 'Instead of writing 10 YAML files per client: a **helm chart** (a template with values) — `values-clienta.yaml` holds only the differences. The ingress with **cert-manager** gets Let’s Encrypt certificates by itself, and rules: `/webhook/*` to webhook processors, everything else to the main (protected by an IP allow-list).'),
          '# values-clienta.yaml (community or your own chart)\nhost: n8n.client-a.com\nimage: { tag: "1.112.4" }\nworker: { replicas: 3, concurrency: 10, autoscaling: { enabled: true, min: 2, max: 10 } }\nwebhook: { replicas: 2 }\ningress:\n  className: nginx\n  annotations: { cert-manager.io/cluster-issuer: letsencrypt, nginx.ingress.kubernetes.io/whitelist-source-range: "203.0.113.0/24" }\nhelm upgrade --install n8n ./charts/n8n -n n8n-clienta -f values-clienta.yaml')
      ],
      practice: [
        B('اكتب ConfigMap وSecret (دون قيم حقيقية في Git).', 'Write a ConfigMap and a Secret (no real values in Git).'),
        B('انشر main وwebhook وworker على kind.', 'Deploy main, webhook and worker on kind.'),
        B('أضف requests/limits وprobes.', 'Add requests/limits and probes.'),
        B('حوّل الملفات إلى Helm values لعميلين.', 'Turn the files into Helm values for two clients.')
      ],
      words: [
        W('configmap', 'إعدادات عادية لـ pods', 'ordinary settings for pods', 'The ConfigMap sets queue mode.'),
        W('secret object', 'كائن Kubernetes للأسرار', 'a Kubernetes object for secrets', 'The encryption key is in a secret object.'),
        W('resource requests', 'الموارد المضمونة للـ pod', 'the resources guaranteed to a pod', 'Resource requests place pods on nodes.'),
        W('resource limits', 'أقصى موارد للـ pod', 'the maximum resources for a pod', 'Memory limits stop runaway workers.'),
        W('liveness probe', 'فحص هل الـ pod ما زال حياً', 'a check that a pod is still alive', 'A failing liveness probe restarts it.'),
        W('readiness probe', 'فحص هل الـ pod جاهز للاستقبال', 'a check that a pod is ready for traffic', 'The readiness probe waits for migrations.'),
        W('helm chart', 'قالب Kubernetes مع قيم', 'a templated Kubernetes package', 'One Helm chart serves every client.'),
        W('cert-manager', 'أداة شهادات TLS تلقائية في Kubernetes', 'a tool for automatic TLS certificates in Kubernetes', 'cert-manager renews the certificate.')
      ],
      read: [{ t: 'n8n hosting: Kubernetes examples', url: 'https://github.com/n8n-io/n8n-hosting', what: B('اطّلع على أمثلة n8n الرسمية.', 'See n8n’s official examples.') }, { t: 'Kubernetes: Configure liveness and readiness probes', url: 'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/', what: B('اقرأ define a liveness HTTP request.', 'Read define a liveness HTTP request.') }],
      challenge: B('انشر n8n queue mode كاملاً على kind/k3d بـ Helm: ConfigMap، وSecret (من ملف محلي لا من Git)، و3 deployments مع resources وprobes، وingress مع TLS (self-signed محلياً)، وPostgres/Redis — وشغّل workflow من webhook إلى الـ worker.', 'Deploy full queue-mode n8n on kind/k3d with Helm: a ConfigMap, a Secret (from a local file, not Git), 3 deployments with resources and probes, an ingress with TLS (self-signed locally), and Postgres/Redis — and run a workflow from a webhook to a worker.'),
      quiz: [
        Q(B('Kubernetes Secret في Git:', 'A Kubernetes Secret in Git:'), [['لا؛ base64 ليس تشفيراً', 'no; base64 is not encryption'], ['آمن', 'safe'], ['مطلوب', 'required']], 0, B('أسرار.', 'Secrets.')),
        Q(B('worker يستهلك كل الذاكرة:', 'A worker eating all memory:'), [['memory limit', 'a memory limit'], ['replicas أكثر', 'more replicas'], ['ingress', 'an ingress']], 0, B('limits.', 'Limits.')),
        Q(B('terminationGracePeriodSeconds للـ worker:', 'terminationGracePeriodSeconds for a worker:'), [['وقت لإنهاء التشغيلات', 'time to finish running executions'], ['وقت التشغيل', 'start time'], ['غير مهم', 'irrelevant']], 0, B('graceful.', 'Graceful.'))
      ] },

    { title: B('التوسّع الآلي', 'Autoscaling'),
      goal: B('عدد الـ workers يتبع حجم العمل وحده.', 'The worker count follows the work by itself.'),
      learn: [
        L(B('HPA ولماذا لا يكفي', 'HPA and why it is not enough'),
          B('**horizontal pod autoscaler** (HPA) يزيد pods حسب CPU أو memory. لكن worker n8n قد يكون منتظراً API (CPU منخفض) والطابور يكبر — HPA على CPU لن يرى المشكلة. المهم فعلاً: طول الطابور.', 'The **horizontal pod autoscaler** (HPA) adds pods based on CPU or memory. But an n8n worker may be waiting on an API (low CPU) while the queue grows — a CPU-based HPA will not see the problem. What really matters: the queue length.'),
          'symptom: queue waiting 2,000 · worker CPU 15% (all waiting on a slow CRM API)\nHPA (CPU 70%) → does nothing ✗\nscale on queue length → 3 → 8 workers → backlog cleared in 6 min ✓ (respect the CRM rate limit!)'),
        L(B('KEDA على Redis', 'KEDA on Redis'),
          B('**keda** يوسّع حسب مقاييس خارجية: طول قائمة Redis (طابور Bull) أو استعلام Prometheus. «لكل 50 مهمة منتظرة worker، من 2 إلى 10». ويمكن لـ KEDA أن يقلّص حتى الحد min بسرعة عندما يفرغ الطابور. ويجب أن يراعي max حدود الـ APIs والقاعدة (الاتصالات!).', '**keda** scales on outside metrics: the length of a Redis list (the Bull queue) or a Prometheus query. «One worker per 50 waiting jobs, from 2 to 10». KEDA can also shrink to the minimum quickly when the queue empties. And the max must respect API and database limits (connections!).'),
          'apiVersion: keda.sh/v1alpha1\nkind: ScaledObject\nmetadata: { name: n8n-worker, namespace: n8n-clienta }\nspec:\n  scaleTargetRef: { name: n8n-worker }\n  minReplicaCount: 2\n  maxReplicaCount: 10          # 10 workers × pool 10 = 100 DB connections → check max_connections!\n  cooldownPeriod: 300\n  triggers:\n    - type: redis\n      metadata: { address: "redis.private.example:6379", listName: "bull:jobs:wait", listLength: "50" }\n      authenticationRef: { name: redis-auth }'),
        L(B('السيرفرات أيضاً', 'The servers too'),
          B('لو طلب KEDA 10 workers ولا يوجد مكان، ستنتظر الـ pods. الـ cluster autoscaler يضيف سيرفرات في الـ node pool (ويزيلها عندما تفرغ). اجعل الـ requests واقعية لتكون الحسابات صحيحة، وضع حداً أقصى للتكلفة (max nodes)، وتنبيهاً عند الوصول إلى السقف.', 'If KEDA asks for 10 workers and there is no room, pods wait. The cluster autoscaler adds servers to the node pool (and removes them when idle). Keep requests realistic so the maths is right, cap the cost (max nodes), and alert when you hit the ceiling.'),
          'workers node pool: min 1, max 5 nodes (s-4vcpu-8gb)\neach worker requests 0.5 CPU / 1 GiB → ~6 workers per node\npeak 10 workers → 2 nodes → cost cap: 5 nodes ≈ known monthly maximum\nalert: "workers at max replicas for 15 min" → investigate (slow API? bug? real growth?)')
      ],
      practice: [
        B('أنشئ HPA على CPU ولاحظ لماذا لا يكفي.', 'Create a CPU HPA and notice why it falls short.'),
        B('ثبّت KEDA وأنشئ ScaledObject على Redis.', 'Install KEDA and create a ScaledObject on Redis.'),
        B('احسب max workers من اتصالات القاعدة.', 'Calculate max workers from database connections.'),
        B('أنشئ تنبيه «وصلنا للسقف».', 'Create a «we hit the ceiling» alert.')
      ],
      words: [
        W('horizontal pod autoscaler', 'أداة Kubernetes لزيادة pods على CPU/memory', 'Kubernetes’ tool adding pods on CPU/memory', 'The horizontal pod autoscaler ignored the queue.'),
        W('keda', 'توسّع آلي على مقاييس خارجية', 'autoscaling on outside metrics', 'KEDA scales on the Redis list.'),
        W('cluster autoscaler', 'زيادة وتقليل سيرفرات الـ cluster', 'adding and removing cluster servers', 'The cluster autoscaler added a node.'),
        W('cooldown period', 'مدة انتظار قبل التصغير', 'a wait before scaling down', 'A cooldown period avoids flapping.'),
        W('cost cap', 'حد أقصى للتكلفة', 'a maximum cost', 'Max nodes is our cost cap.')
      ],
      read: [{ t: 'KEDA: Redis Lists scaler', url: 'https://keda.sh/docs/latest/scalers/redis-lists/', what: B('اقرأ المثال.', 'Read the example.') }],
      challenge: B('على kind: KEDA يزيد workers من 2 إلى 8 على طابور Redis — أرسل 2000 webhook (k6 من أسبوع 39) وشاهد الـ workers تزيد وتقل، وقِس وقت تفريغ الطابور، وتأكد من أن الاتصالات أقل من الحد.', 'On kind: KEDA scales workers from 2 to 8 on the Redis queue — send 2,000 webhooks (k6 from week 39) and watch workers grow and shrink, measure the queue drain time, and confirm connections stay under the limit.'),
      quiz: [
        Q(B('workers تنتظر API والطابور يكبر:', 'Workers waiting on an API while the queue grows:'), [['وسّع حسب طول الطابور', 'scale on queue length'], ['HPA على CPU', 'an HPA on CPU'], ['انتظر', 'wait']], 0, B('KEDA.', 'KEDA.')),
        Q(B('maxReplicaCount يتحدد بـ:', 'maxReplicaCount is set by:'), [['حدود الـ APIs واتصالات القاعدة', 'API limits and DB connections'], ['أكبر رقم ممكن', 'the biggest possible number'], ['عدد العملاء', 'the client count']], 0, B('اعتماديات.', 'Dependencies.')),
        Q(B('pods تنتظر مكاناً:', 'Pods waiting for room:'), [['cluster autoscaler يضيف nodes', 'the cluster autoscaler adds nodes'], ['احذف pods', 'delete pods'], ['مستحيل', 'impossible']], 0, B('سيرفرات.', 'Servers.'))
      ] },

    { title: B('GitOps والتحديثات', 'GitOps and updates'),
      goal: B('كل تغيير في الـ cluster يمر عبر Git ومراجعة.', 'Every cluster change goes through Git and review.'),
      learn: [
        L(B('GitOps', 'GitOps'),
          B('**gitops**: ريبو فيه الحالة المطلوبة للـ cluster (Helm values لكل عميل)، وأداة مثل **argo cd** أو Flux تطبّقها، وتلغي أي تعديل يدوي إذا كان **auto-sync** مع **selfHeal** مفعّلاً (ليس افتراضياً). التحديث = PR يغيّر `image.tag` ← مراجعة ← دمج ← Argo يطبّق. والرجوع = revert. وهي فكرة workflows as code نفسها (أسبوع 38) لكن للبنية.', '**gitops**: a repo holding the cluster’s desired state (Helm values per client), and a tool such as **argo cd** or Flux applying it, and undoing manual edits when **automated sync** with **selfHeal** is on (not the default). An update = a PR changing `image.tag` → review → merge → Argo applies. Rollback = a revert. The same idea as workflows as code (week 38), for infrastructure.'),
          'infra-repo/\n  clients/clienta/values.yaml     image.tag: 1.112.4 · workers max 10\n  clients/clientb/values.yaml     image.tag: 1.110.2 (pinned: custom node not yet compatible)\n  apps/argocd-apps.yaml           one Argo Application per client namespace\nPR "bump clienta to 1.112.4" → CI renders the chart + kubeconform → review → merge → Argo syncs'),
        L(B('rolling update', 'Rolling updates'),
          B('**rolling update** في Kubernetes يستبدل الـ pods واحداً واحداً: يصبح pod الجديد ready (readiness probe) قبل أن يُزال القديم — دون توقف. للـ workers: `maxUnavailable: 0` و`terminationGracePeriodSeconds` كافٍ. وللـ main: n8n ينفّذ migrations — استراتيجية `Recreate` للـ main الواحد مع نسخة احتياطية قبلها.', 'A **rolling update** in Kubernetes replaces pods one by one: a new pod becomes ready (readiness probe) before the old one goes — no downtime. For workers: `maxUnavailable: 0` and enough `terminationGracePeriodSeconds`. For the main: n8n runs migrations — use the `Recreate` strategy for the single main, with a backup mark first.'),
          'worker Deployment:\n  strategy: { type: RollingUpdate, rollingUpdate: { maxSurge: 1, maxUnavailable: 0 } }\nmain Deployment (single):\n  strategy: { type: Recreate }      # never two mains migrating the DB at once\nkubectl rollout status deploy/n8n-worker -n n8n-clienta\nkubectl rollout undo deploy/n8n-worker -n n8n-clienta    # emergency (then revert in Git)'),
        L(B('عملاء كثيرون', 'Many clients'),
          B('لوكالة لديها عملاء كثيرون على cluster واحد: namespace لكل عميل، وNetworkPolicy تمنع namespaces من مخاطبة بعضها، وResourceQuota لكل عميل (حتى لا يخنق أحدهم الباقين)، وقاعدة وRedis منفصلان (أو قواعد منفصلة على نفس السيرفر المُدار)، ومفاتيح تشفير مختلفة. وتحديث العملاء على مراحل: العميل التجريبي أولاً.', 'For an agency with many clients on one cluster: a namespace per client, NetworkPolicies stopping namespaces from talking to each other, a ResourceQuota per client (so one cannot starve the rest), separate databases and Redis (or separate databases on the same managed server), and different encryption keys. Update clients in waves: a canary client first.'),
          'per client: Namespace · ResourceQuota (cpu 8, memory 16Gi) · NetworkPolicy (deny other namespaces)\n            own DB + Redis db index/instance · own N8N_ENCRYPTION_KEY · own ingress host\nupgrade waves: internal → clientA (canary, 24 h) → the rest')
      ],
      practice: [
        B('أنشئ ريبو infra بـ values لعميلين.', 'Create an infra repo with values for two clients.'),
        B('ثبّت Argo CD على kind واربطه بالريبو.', 'Install Argo CD on kind and connect it to the repo.'),
        B('نفّذ تحديثاً بـ PR وrollback بـ revert.', 'Do an update via a PR and a rollback via a revert.'),
        B('أضف ResourceQuota وNetworkPolicy لكل عميل.', 'Add a ResourceQuota and NetworkPolicy per client.')
      ],
      words: [
        W('gitops', 'Git هو مصدر حالة البنية', 'Git as the source of infrastructure state', 'With GitOps, updates are PRs.'),
        W('argo cd', 'أداة GitOps بتطبّق Git على Kubernetes', 'a GitOps tool applying Git to Kubernetes', 'Argo CD synced the new tag.'),
        W('rolling update', 'استبدال الـ pods واحداً واحداً', 'replacing pods one by one', 'A rolling update keeps webhooks up.'),
        W('resource quota', 'حد موارد لـ namespace', 'a resource limit per namespace', 'Each client has a resource quota.'),
        W('network policy', 'قواعد من يخاطب من في الـ cluster', 'rules for who may talk to whom in a cluster', 'A network policy isolates clients.')
      ],
      read: [{ t: 'Argo CD: Getting started', url: 'https://argo-cd.readthedocs.io/en/stable/getting_started/', what: B('اقرأ الخطوات.', 'Read the steps.') }, { t: 'Kubernetes: Network policies', url: 'https://kubernetes.io/docs/concepts/services-networking/network-policies/', what: B('اقرأ المثال.', 'Read the example.') }],
      challenge: B('أنشئ منصة متعددة العملاء على kind: ريبو GitOps بعميلين، وArgo CD، وnamespace وquota وnetwork policy لكل عميل، وتحديث canary لعميل واحد ثم الثاني، وrollback بـ revert — ووثّق كل خطوة.', 'Build a multi-client platform on kind: a GitOps repo with two clients, Argo CD, a namespace, quota and network policy per client, a canary update for one client then the other, and a rollback via revert — documenting each step.'),
      quiz: [
        Q(B('تعديل يدوي بـ kubectl edit، وArgo CD مفعّل فيه selfHeal:', 'A manual kubectl edit, with Argo CD selfHeal enabled:'), [['Argo يعيده إلى حالة Git', 'Argo reverts it to Git’s state'], ['يبقى كما هو', 'it stays'], ['يُحفظ في Git', 'it is saved to Git']], 0, B('Git هو المرجع.', 'Git is the source.')),
        Q(B('الـ main الواحد عند التحديث:', 'The single main during an update:'), [['Recreate مع نسخة قبلها', 'Recreate, with a backup first'], ['اثنان معاً', 'two at once'], ['دون backup', 'no backup']], 0, B('migrations.', 'Migrations.')),
        Q(B('عميل يخنق موارد الباقين:', 'One client starving the rest:'), [['ResourceQuota', 'a ResourceQuota'], ['ingress', 'an ingress'], ['configmap', 'a configmap']], 0, B('حدود.', 'Limits.'))
      ] },

    { title: B('التشغيل اليومي', 'Day-to-day operations'),
      goal: B('cluster يُراقَب ويُصلَح بهدوء.', 'A cluster monitored and fixed without drama.'),
      learn: [
        L(B('أوامر الطوارئ', 'Emergency commands'),
          B('كل من يدير n8n على Kubernetes يجب أن يعرف: كيف يرى الـ pods وحالتها، ويقرأ لوج pod، ويدخل pod، ويعيد تشغيل deployment، ويرى events (لماذا لا يقلع pod)، ويوقف worker يدوياً. ضعها في runbook (أسبوع 40).', 'Anyone running n8n on Kubernetes must know how to: list pods and their state, read a pod’s logs, open a shell in a pod, restart a deployment, read events (why a pod will not start), and stop a worker manually. Put them in the runbook (week 40).'),
          'kubectl get pods -n n8n-clienta -o wide\nkubectl logs deploy/n8n-worker -n n8n-clienta --tail=100 -f\nkubectl describe pod <pod> -n n8n-clienta        # events: OOMKilled? ImagePullBackOff? probe failed?\nkubectl rollout restart deploy/n8n-webhook -n n8n-clienta\nkubectl top pods -n n8n-clienta                   # CPU/memory now\nkubectl exec -it deploy/n8n-main -n n8n-clienta -- n8n audit'),
        L(B('مشاكل شائعة', 'Common problems'),
          B('OOMKilled (الـ worker تجاوز memory limit: items كبيرة — أسبوع 39)، وCrashLoopBackOff (إعداد خاطئ، القاعدة غير متصلة، مفتاح تشفير خاطئ)، وPending (لا يوجد مكان: requests كبيرة أو node pool وصل إلى الحد)، والـ webhooks 502 (الـ readiness probe معطوب أو الـ ingress). لكل واحدة سبب في الـ events أو اللوج.', 'OOMKilled (a worker exceeded its memory limit: big items — week 39), CrashLoopBackOff (a wrong setting, the database unreachable, a wrong encryption key), Pending (no room: big requests or the node pool at its limit), and webhook 502s (a broken readiness probe or the ingress). Each has its cause in the events or logs.'),
          'OOMKilled          → kubectl describe → Last State: OOMKilled → find the big item / raise limit carefully\nCrashLoopBackOff   → kubectl logs --previous → "Mismatching encryption keys" → fix the Secret\nPending            → describe → "0/3 nodes available: insufficient memory" → lower requests or add nodes\n502 on webhooks    → kubectl get endpoints n8n-webhook → empty? readiness failing → check /healthz'),
        L(B('المراقبة على Kubernetes', 'Monitoring on Kubernetes'),
          B('نفس مراقبة أسبوع 40 بأدوات Kubernetes: kube-prometheus-stack (Prometheus وGrafana وAlertmanager) يجمع مقاييس n8n والـ pods والـ nodes، وتنبيهات: pods تعيد التشغيل كثيراً، وOOMKilled، وreplicas عند السقف، وcertificate أوشك على الانتهاء، وdisk الـ nodes. واللوج بـ Loki كما هو.', 'The same monitoring as week 40 with Kubernetes tools: kube-prometheus-stack (Prometheus, Grafana and Alertmanager) collecting n8n, pod and node metrics, with alerts: pods restarting often, OOMKilled, replicas at the ceiling, a certificate about to expire, node disk. Logs with Loki as before.'),
          'alerts (PrometheusRule)\n- KubePodCrashLooping (n8n pods)            → critical\n- container OOMKilled in n8n-clienta         → warning, link to week 39 notes\n- n8n-worker replicas == max for 15 m       → warning (capacity)\n- certmanager certificate expires < 14 d    → warning\n- n8n failure rate > 5% (week 40 rule)       → critical')
      ],
      practice: [
        B('تدرّب على أوامر الطوارئ الستة.', 'Practise the six emergency commands.'),
        B('نفّذ OOMKilled متعمداً وشخّصه.', 'Cause an OOMKilled on purpose and diagnose it.'),
        B('نفّذ CrashLoop بمفتاح تشفير خاطئ وأصلحه.', 'Cause a CrashLoop with a wrong encryption key and fix it.'),
        B('ثبّت kube-prometheus-stack وأضف 3 تنبيهات.', 'Install kube-prometheus-stack and add 3 alerts.')
      ],
      words: [
        W('oomkilled', 'الـ pod أُغلق لأنه تجاوز حد الذاكرة', 'a pod killed for exceeding its memory limit', 'The worker was OOMKilled on a 200 MB item.'),
        W('crashloopbackoff', 'الـ pod يتعطل ويعيد التشغيل باستمرار', 'a pod crashing and restarting repeatedly', 'A wrong key caused CrashLoopBackOff.'),
        W('pending pod', 'pod ينتظر مكاناً ليعمل فيه', 'a pod waiting for room to run', 'A pending pod means no free memory.'),
        W('kubectl', 'أداة سطر أوامر Kubernetes', 'the Kubernetes command-line tool', 'kubectl logs shows the worker output.'),
        W('kube-prometheus-stack', 'حزمة مراقبة كاملة لـ Kubernetes', 'a complete monitoring bundle for Kubernetes', 'kube-prometheus-stack ships Grafana.')
      ],
      read: [{ t: 'Kubernetes: Debug pods', url: 'https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/', what: B('اقرأ My pod stays pending وcrashing.', 'Read My pod stays pending and crashing.') }],
      challenge: B('نفّذ «يوم أعطال» على kind: 4 مشاكل متعمدة (OOM، مفتاح خاطئ، Pending، readiness معطوب)، وشخّص وأصلح كل واحدة بأوامر الـ runbook، وأضف تنبيهاً لكل واحدة.', 'Run a «failure day» on kind: 4 deliberate problems (OOM, a wrong key, Pending, a broken readiness probe), diagnose and fix each with runbook commands, and add an alert for each.'),
      quiz: [
        Q(B('pod أُغلق بـ OOMKilled:', 'A pod ended with OOMKilled:'), [['تجاوز memory limit', 'it exceeded the memory limit'], ['CPU مرتفع', 'high CPU'], ['شبكة', 'network']], 0, B('ذاكرة.', 'Memory.')),
        Q(B('لماذا لا يقلع pod؟', 'Why will a pod not start?'), [['kubectl describe (events)', 'kubectl describe (events)'], ['أعد تشغيل الـ cluster', 'restart the cluster'], ['احذف الـ namespace', 'delete the namespace']], 0, B('events.', 'Events.')),
        Q(B('webhooks تُرجع 502:', 'Webhooks return 502:'), [['endpoints فاضية؟ readiness', 'empty endpoints? readiness'], ['القاعدة', 'the database'], ['DNS دائماً', 'always DNS']], 0, B('تشخيص.', 'Diagnosis.'))
      ] },

    { title: B('مراجعة الشهر الحادي عشر ومشروعه', 'Month 11 review and project'),
      goal: B('صورة كاملة للمؤسسات: الأمان والخصوصية والاستمرارية والتوسّع.', 'The whole enterprise picture: security, privacy, continuity and scale.'),
      review: [
        B('الأمان: threat model، الأسرار، الأدوار وSSO، webhooks وCode، التدقيق (أسبوع 41).', 'Security: threat model, secrets, roles and SSO, webhooks and Code, audits (week 41).'),
        B('الخصوصية: القوانين، التقليل، الاحتفاظ، الطلبات، masking، DPA وDPIA (أسبوع 42).', 'Privacy: laws, minimisation, retention, requests, masking, DPA and DPIA (week 42).'),
        B('الاستمرارية: RTO/RPO، HA، PITR و3-2-1، DR والتمارين، تحديث من غير توقف (أسبوع 43).', 'Continuity: RTO/RPO, HA, PITR and 3-2-1, DR and drills, zero-downtime upgrades (week 43).'),
        B('Kubernetes: متى، والـ deployments والأسرار، وHelm وingress.', 'Kubernetes: when, deployments and secrets, Helm and ingress.'),
        B('KEDA على الطابور، GitOps، تعدد العملاء، والتشغيل اليومي.', 'KEDA on the queue, GitOps, multi-tenancy and day-to-day operations.')
      ],
      project: B('مشروع الشهر الحادي عشر «منصة n8n مؤسسية» (على Compose أو Kubernetes حسب قرارك الموثّق): threat model وتقوية (SSO/2FA، وprojects، وأسرار في store، وwebhooks بمصادقة، وCode محدود، وn8n audit نظيف)، وخصوصية (خريطة بيانات، احتفاظ آلي، مركز طلبات، masking، DPIA)، واستمرارية (RTO/RPO، وPITR و3-2-1 immutable، وDR runbook وتمرين مقيس، وترقية دون توقف)، وتوسّع (queue mode مع autoscaling على الطابور، وGitOps إذا كان Kubernetes) — وملف واحد للعميل «كيف نحمي ونشغّل أتمتتك».', 'Month 11 project «enterprise n8n platform» (on Compose or Kubernetes per your documented decision): a threat model and hardening (SSO/2FA, projects, secrets in a store, authenticated webhooks, a limited Code node, a clean n8n audit), privacy (a data map, automatic retention, a request centre, masking, a DPIA), continuity (RTO/RPO, PITR and immutable 3-2-1, a DR runbook with a measured drill, zero-downtime upgrades), and scaling (queue mode autoscaled on the queue, GitOps if Kubernetes) — plus one document for the client: «how we protect and run your automation».'),
      test: [
        Q(B('أصغر وحدة تشغيل في Kubernetes:', 'The smallest runnable unit in Kubernetes:'), [['pod', 'a pod'], ['node', 'a node'], ['namespace', 'a namespace']], 0, B('containers.', 'Containers.')),
        Q(B('عميل واحد صغير:', 'One small client:'), [['Compose + managed DB', 'Compose + a managed DB'], ['Kubernetes متعدد المناطق', 'multi-region Kubernetes'], ['دون backups', 'no backups']], 0, B('مناسب.', 'Fitting.')),
        Q(B('الإعدادات العادية:', 'Ordinary settings:'), [['ConfigMap', 'ConfigMap'], ['Secret', 'Secret'], ['Ingress', 'Ingress']], 0, B('ليست سرية.', 'Not secret.')),
        Q(B('pod ممنوع أن يأخذ أكثر من 2Gi:', 'A pod must not exceed 2Gi:'), [['memory limit', 'a memory limit'], ['request', 'a request'], ['probe', 'a probe']], 0, B('حد.', 'A cap.')),
        Q(B('pod غير جاهز لا يستقبل traffic:', 'A not-ready pod gets no traffic via:'), [['readiness probe', 'the readiness probe'], ['liveness probe', 'the liveness probe'], ['HPA', 'the HPA']], 0, B('جاهزية.', 'Readiness.')),
        Q(B('قالب لعملاء كثيرين:', 'A template for many clients:'), [['Helm chart بـ values', 'a Helm chart with values'], ['نسخ YAML', 'copied YAML'], ['يدوي', 'by hand']], 0, B('قيم.', 'Values.')),
        Q(B('شهادات TLS تلقائية:', 'Automatic TLS certificates:'), [['cert-manager', 'cert-manager'], ['KEDA', 'KEDA'], ['Argo', 'Argo']], 0, B('Let’s Encrypt.', 'Let’s Encrypt.')),
        Q(B('توسّع workers حسب طابور Redis:', 'Scaling workers on the Redis queue:'), [['KEDA', 'KEDA'], ['HPA على CPU', 'a CPU HPA'], ['cron', 'cron']], 0, B('مقياس خارجي.', 'An outside metric.')),
        Q(B('التحديث بـ PR والتطبيق آلي:', 'Updates via PR, applied automatically:'), [['GitOps', 'GitOps'], ['SSH', 'SSH'], ['FTP', 'FTP']], 0, B('Argo CD.', 'Argo CD.')),
        Q(B('عزل العملاء في cluster:', 'Isolating clients in a cluster:'), [['namespace + quota + network policy', 'namespace + quota + network policy'], ['labels فقط', 'labels only'], ['أسماء مختلفة', 'different names']], 0, B('طبقات.', 'Layers.')),
        Q(B('CrashLoopBackOff بعد تغيير Secret:', 'CrashLoopBackOff after a Secret change:'), [['logs --previous؛ غالباً مفتاح خاطئ', 'logs --previous; likely a wrong key'], ['زِد replicas', 'add replicas'], ['احذف الـ cluster', 'delete the cluster']], 0, B('تشخيص.', 'Diagnosis.')),
        Q(B('n8n main واحد عند التحديث:', 'A single n8n main during an update:'), [['Recreate', 'Recreate'], ['RollingUpdate باثنين', 'RollingUpdate with two'], ['دون backup', 'no backup']], 0, B('migrations.', 'Migrations.'))
      ] }
  ]
};
