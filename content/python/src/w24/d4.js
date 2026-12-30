// Python week 24, day 4 — GitHub Actions from the check to the release: two jobs, an image with a number, secrets that stay secret, two ways to the server, and updates that come as pull requests.
// Checked 2026-12-30: python check.py of the first job ran on Windows, and its tests in python:3.14-slim on Linux; the script of the second job ran on our computer up to the push. The push to ghcr.io itself was not run (it would publish a package); it follows the pages of GitHub and Docker. Versions of the actions are the current major ones.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من الرفع إلى الخادم: CI/CD', 'From a push to the server: CI/CD'),
  goal: B('كل رفع إلى GitHub يُفحص وحده، وكل رقم إصدار يصنع صورة جاهزة، والأسرار لا تظهر في كود ولا سجل، والتحديثات تصلك طلبات دمج مفحوصة.',
    'Each push to GitHub is checked by itself, each version number makes an image that is ready to use, secrets show neither in the code nor in a log, and updates come to you as pull requests that were checked.'),
  learn: [
    L(B('من الفحص إلى الإصدار', 'From the check to the release'),
      B('في الأسبوع 22 كتبت workflow يشغّل `check.py` عند كل رفع. هذا اسمه **CI**. واليوم تضيف الخطوة التالية: حين تضع رقم إصدار، تُبنى الصورة وتُحفظ. وهذا بداية **CD**.\n\nوالملف في المثال فيه عملان (jobs):\n\n- `checks`: عند كل رفع إلى `main`، وكل طلب دمج، وكل رقم.\n- `image`: **بعد** نجاح الأول (`needs: checks`)، و**فقط** حين يبدأ الاسم بـ `v` (السطر `if`).\n\nوكيف تصدر نسخة؟ أمران:\n\n```\ngit tag -a v1.4.0 -m "faster report"\ngit push origin v1.4.0\n```\n\nفالرقم في Git، والرقم على الصورة، والرقم في `/health` واحد. وحين يقول العميل «عندي 1.3.2» تعرف الكود الذي عنده بالضبط: `git switch --detach v1.3.2`.\n\nوثلاثة أسطر صغيرة لا تنسها:\n\n- `timeout-minutes`: عمل علق لا يأكل دقائقك ست ساعات.\n- `permissions: contents: read`: القراءة فقط، وتزيد لكل عمل ما يحتاجه وحده.\n- `ubuntu-24.04` لا `ubuntu-latest`: لا يتغير الجهاز تحتك.\n\n**وماذا جربنا؟** أوامر العمل الأول كاملة، والاختبارات على لينكس أيضاً. وسكربت العمل الثاني حتى آخر سطر قبل `docker push`. والرفع نفسه لم نشغّله، لأنه ينشر حزمة. ستكون أنت أول من يراه: جربه برقم `v0.0.1` على مشروع خاص.',
        'In week 22 you wrote a workflow that runs `check.py` at each push. That is called **CI**. Today you add the next step: when you set a version number, the image is built and stored. That is the start of **CD**.\n\nThe file in the example has two jobs:\n\n- `checks`: at each push to `main`, for each pull request, and for each version number.\n- `image`: **after** the first one went well (`needs: checks`), and **only** when the name starts with a `v` (the line with `if`).\n\nHow do you release a version? With two commands:\n\n```\ngit tag -a v1.4.0 -m "faster report"\ngit push origin v1.4.0\n```\n\nSo the number in Git, the number of the image and the number in `/health` are one. When a customer says “I have 1.3.2”, you know exactly which code it is: `git switch --detach v1.3.2`.\n\nThree small lines that you should not forget:\n\n- `timeout-minutes`: a job that hangs does not eat your minutes for six hours.\n- `permissions: contents: read`: only reading, and each job gets what it needs on top.\n- `ubuntu-24.04`, and not `ubuntu-latest`: the computer does not change under your feet.\n\n**What did we try?** All of the commands of the first job, and the tests on Linux too. The script of the second job, up to the last line before `docker push`. The push itself we did not run, because it publishes a package. You will be the first to see it: try it with the number `v0.0.1` on a private project.'),
      `name: checks and image
on:
  push:
    branches: [main]
    tags: ["v*"]
  pull_request:

permissions:
  contents: read

jobs:
  checks:
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.14"
          cache: pip
      - run: pip install -r requirements-dev.txt
      - run: python check.py

  image:
    needs: checks
    if: startsWith(github.ref, 'refs/tags/v')
    runs-on: ubuntu-24.04
    timeout-minutes: 15
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v7
      - uses: docker/login-action@v4
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - name: Build and push
        env:
          IMAGE: ghcr.io/\${{ github.repository }}
          TAG: \${{ github.ref_name }}
        run: |
          version="\${TAG#v}"                                          # v1.4.0 -> 1.4.0
          image="$(echo "$IMAGE" | tr '[:upper:]' '[:lower:]'):$version"  # capitals are not allowed here
          docker build --build-arg VERSION="$version" -t "$image" .
          docker push "$image"`,
      B('وضعت العملين بلا `needs`. فشل اختبار، وفي اللحظة نفسها رُفعت صورة فيها الخطأ.', 'You wrote the two jobs without `needs`. A test failed, and at the same moment an image with the mistake in it was pushed.'), { show: 1 }),
    L(B('أين تعيش الصور؟', 'Where do the images live?'),
      B('بناء الصورة على الخادم يعمل، لكنه يحتاج إلى الكود كله هناك، ويأخذ ذاكرته ووقته. والبديل **سجل صور** (registry): يبنيها GitHub، ويحفظها في `ghcr.io`، ويأخذها الخادم جاهزة. والصورة التي فُحصت هي نفسها التي تعمل.\n\nوالاسم: `ghcr.io/you/shop:1.4.0`. وعليك أن تعرف:\n\n- **حروف صغيرة فقط.** اسم حسابك فيه حرف كبير؟ جربناه: `repository name must be lowercase`. لذلك في السكربت `tr`.\n- **أول رفع يكون خاصاً.** فالخادم يحتاج إلى تسجيل دخول برمز يقرأ الحزم فقط (`read:packages`).\n- `GITHUB_TOKEN` يصنعه GitHub لكل تشغيل، ويموت بعده. لا تصنع رمزاً بيدك لهذا.\n\nوكيف يعرف الخادم؟ سطر واحد في `.env` عليه: `IMAGE=ghcr.io/you/shop`. وفي `compose.yaml`: `image: ${IMAGE:-shop}:${VERSION:-dev}`. و`deploy.sh` هو نفسه: يبحث عن الصورة على الجهاز، ثم في السجل، ثم يبنيها.\n\n**ولا تعد استعمال رقم أبداً.** صورتان مختلفتان باسم `1.4.0` تعنيان أن «ارجع إلى 1.4.0» كلام بلا معنى. أخطأت في `1.4.0`؟ أصدر `1.4.1`.\n\nو`latest` اسم عادي، لا «الأحدث». هو آخر ما رفعه شخص بهذا الاسم. لا تنشر به.',
        'Building the image on the server works. But it needs all of the code there, and takes memory and time from it. The other way is a **registry** for images: GitHub builds them and stores them on `ghcr.io`, and the server takes them ready-made. The image that was checked is the very one that runs.\n\nThe name is `ghcr.io/you/shop:1.4.0`. You should know:\n\n- **Small letters only.** Is there a capital in the name of your account? We tried it: `repository name must be lowercase`. That is why there is a `tr` in the script.\n- **The first push is private.** So the server needs to log in, with a token that can only read packages (`read:packages`).\n- `GITHUB_TOKEN` is made by GitHub for each run, and dies after it. Do not make a token by hand for this.\n\nHow does the server know? With one line in its `.env`: `IMAGE=ghcr.io/you/shop`. In `compose.yaml` there is `image: ${IMAGE:-shop}:${VERSION:-dev}`. The `deploy.sh` is the same: it looks for the image on the computer, then in the registry, and then it builds it.\n\n**Never use a number twice.** Two different images with the name `1.4.0` mean that “go back to 1.4.0” says nothing. Was there a mistake in `1.4.0`? Release `1.4.1`.\n\n`latest` is a name like any other, and does not mean “the newest”. It is what somebody pushed last with this name. Do not deploy with it.'),
      `import re

def image_name(repository, ref):
    """ref is what GitHub gives: refs/heads/main, refs/pull/7/merge or refs/tags/v1.4.0"""
    match = re.fullmatch(r"refs/tags/v(\\d+\\.\\d+\\.\\d+)", ref)
    if not match:
        return None                                    # nothing to publish
    return f"ghcr.io/{repository.lower()}:{match[1]}"

for ref in ("refs/heads/main", "refs/pull/7/merge", "refs/tags/v1.4.0", "refs/tags/v2", "refs/tags/v1.5.0-beta"):
    print(f"{ref:24}", image_name("Sara-Tea/Shop", ref))`,
      B('نشرت `latest` على الخادم. ظهر خطأ، وأردت أن تعود، ولم يعرف أحد أي نسخة كانت تعمل أمس.', 'You deployed `latest` on the server. There was a mistake, you wanted to go back, and nobody knew which version was running yesterday.'), { run: 1 }),
    L(B('أسرار لا تظهر', 'Secrets that do not show'),
      B('في المستودع: Settings، ثم Secrets and variables، ثم Actions. تكتب السر مرة، ولا يستطيع أحد قراءته بعدها، ولا أنت. وفي الملف: `${{ secrets.NAME }}`.\n\nوGitHub يخفي قيمته في السجل بنجوم. **لكنه يبحث عن النص نفسه.** اطبعه بـ base64، أو جزءاً منه، ويظهر.\n\nوأربع قواعد:\n\n**1. السر في `env` للخطوة التي تحتاجه وحدها**، لا في أعلى الملف.\n\n**2. طلب دمج من نسخة شخص آخر (fork) لا يحصل على أسرارك.** هذا يحميك: وإلا كتب أي غريب طلباً يطبعها. فلا تبحث عن طريقة «تصلح» ذلك.\n\n**3. لا تضع نص غريب داخل `run`.** عنوان طلب الدمج يكتبه غيرك. والسطر:\n\n```\nrun: echo "${{ github.event.pull_request.title }}"\n```\n\nيلصق العنوان في الأمر **قبل** تشغيله. فعنوان فيه `"; curl …` صار أمراً. الحل: ضعه في `env`، واستعمله كمتغير: `"$TITLE"`. المثال يريك الفرق.\n\n**4. action من شخص لا تعرفه كود يعمل عندك**، ومعه أسرارك. اسم مثل `@v4` يستطيع صاحبه أن يغيره غداً. لما هو من GitHub أو Docker يكفي الرقم الكبير، ولغيرهما اكتب رقم الـ commit كاملاً.\n\n**وإن تسرب سر:** غيّره أولاً، ثم احذفه من مكانه. حذف السطر من Git لا يحذفه من التاريخ.',
        'In the repository: Settings, then Secrets and variables, then Actions. You type the secret once, and nobody can read it afterwards, not even you. In the file it is `${{ secrets.NAME }}`.\n\nGitHub hides its value in the log behind stars. **But it looks for that exact text.** Print it as base64, or a part of it, and it shows.\n\nFour rules:\n\n**1. The secret goes into the `env` of the one step that needs it**, and not to the top of the file.\n\n**2. A pull request from the copy of another person (a fork) does not get your secrets.** That protects you: otherwise any stranger could write a request that prints them. So do not look for a way to “repair” this.\n\n**3. Do not put text of a stranger into a `run`.** The title of a pull request is written by somebody else. This line:\n\n```\nrun: echo "${{ github.event.pull_request.title }}"\n```\n\npastes the title into the command **before** it runs. A title with `"; curl …` in it has become a command. The way out: put it into `env`, and use it as a variable: `"$TITLE"`. The example shows the difference.\n\n**4. An action from somebody you do not know is code that runs with you**, next to your secrets. Its owner can change a name such as `@v4` tomorrow. For those of GitHub or Docker the major number is enough; for others, write the full number of the commit.\n\n**If a secret got out:** change it first, and then remove it from its place. Deleting the line from Git does not delete it from the history.'),
      `import shlex

title = 'Fix the report"; echo STOLEN; echo "'          # a stranger wrote this title

# what GitHub does with  run: echo "\${{ github.event.pull_request.title }}"
pasted = 'echo "' + title + '"'
print("the shell gets:", pasted)

parts = shlex.shlex(pasted, posix=True, punctuation_chars=True)
commands, words = [], []
for word in parts:
    if word == ";":
        commands.append(words)
        words = []
    else:
        words.append(word)
commands.append(words)
print("commands:", len(commands))
for words in commands:
    print("  ", words)

# with  env: TITLE  and  run: echo "$TITLE"  the shell reads the command first, and then the value
print("safe: 1 command, and its text is", [title])`,
      B('كتبت `run: echo ${{ secrets.KEY }} | base64` لتتأكد أن السر وصل. ظهر في سجل يقرؤه الجميع.', 'You wrote `run: echo ${{ secrets.KEY }} | base64`, to make sure that the secret arrived. It showed in a log that everybody can read.'), { run: 1 }),
    L(B('من GitHub إلى خادمك', 'From GitHub to your server'),
      B('الصورة في السجل. فمن يقول للخادم أن يأخذها؟ طريقان:\n\n**الأول: أنت.** تدخل بـ SSH وتكتب `./deploy.sh 1.4.0`. عشر ثوان من وقتك، ولا يملك GitHub أي مفتاح إلى خادمك، وأنت أمام الشاشة إن فشل. **ابدأ بهذا**، وابق عليه ما دمت تنشر مرة في الأسبوع.\n\n**الثاني: عمل ثالث في الـ workflow** يدخل بـ SSH ويكتب الأمر نفسه. يفيد حين ينشر أكثر من شخص، أو كل يوم. وهذا ما في المثال، وانتبه إلى أربعة أشياء فيه:\n\n- `environment: production`: تضيف له في الإعدادات موافقة إنسان قبل أن يعمل. (في المستودعات الخاصة تحتاج إلى خطة مدفوعة.)\n- **مفتاح SSH لهذا العمل وحده**، لا مفتاحك أنت.\n- `known_hosts` من سر محفوظ. وكثيرون يكتبون `StrictHostKeyChecking=no`، ومعناها: «ادخل إلى أي جهاز يقول إنه خادمي».\n- `concurrency`: نشران في اللحظة نفسها لا يعملان معاً.\n\nوعلى الخادم تستطيع أن تقيد هذا المفتاح في `authorized_keys` فلا يشغل إلا أمراً واحداً: `command="…/deploy.sh"`. فمن سرقه يستطيع أن ينشر نسخة، لا أن يقرأ قاعدتك.\n\nو`deploy.sh` هو نفسه في الطريقين. **المنطق في ملف تستطيع تشغيله بيدك**، لا في YAML لا يعمل إلا عند GitHub. وهذه نصيحة لكل workflow: سطر واحد ينادي سكربتاً.\n\nوهذا العمل الثالث لم نشغّله، فلا خادم عندنا. جرّبه أولاً على خادم تجربة.',
        'The image is in the registry. Who tells the server to take it? There are two ways:\n\n**The first: you do.** You log in with SSH, and type `./deploy.sh 1.4.0`. It takes ten seconds of your time, GitHub holds no key to your server, and you are in front of the screen if it fails. **Start with this one**, and stay with it as long as you deploy once a week.\n\n**The second: a third job in the workflow**, which logs in with SSH and types the same command. It helps when several people deploy, or each day. This is what the example shows, and four things in it matter:\n\n- `environment: production`: in the settings you can ask for the approval of a person before it runs. (For private repositories this needs a paid plan.)\n- **An SSH key for this job alone**, and not your own.\n- `known_hosts` from a stored secret. Many people write `StrictHostKeyChecking=no`, which means: “log in to any computer that says it is my server”.\n- `concurrency`: two releases at the same moment do not run together.\n\nOn the server you can tie this key down in `authorized_keys`, so that it runs only one command: `command="…/deploy.sh"`. Whoever steals it can deploy a version, but cannot read your database.\n\nThe `deploy.sh` is the same in both ways. **The logic is in a file that you can run by hand**, and not in YAML that runs only at GitHub. That is good advice for every workflow: one line that calls a script.\n\nWe did not run this third job, because we have no server. Try it on a test server first.'),
      `  deploy:
    needs: image
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    environment: production
    concurrency: production
    steps:
      - name: Deploy over SSH
        env:
          SSH_KEY: \${{ secrets.DEPLOY_SSH_KEY }}
          KNOWN_HOSTS: \${{ secrets.DEPLOY_KNOWN_HOSTS }}     # the output of: ssh-keyscan YOUR-SERVER (compare it)
          TARGET: \${{ vars.DEPLOY_TARGET }}                  # deploy@shop.example.com
          TAG: \${{ github.ref_name }}
        run: |
          umask 077
          printf '%s\\n' "$SSH_KEY" > key
          printf '%s\\n' "$KNOWN_HOSTS" > known_hosts
          echo "$TAG" | grep -Eqx 'v[0-9]+\\.[0-9]+\\.[0-9]+' || { echo "not a version: $TAG"; exit 1; }
          ssh -i key -o IdentitiesOnly=yes -o UserKnownHostsFile=known_hosts "$TARGET" "./shop/deploy.sh \${TAG#v}"`,
      B('أعطيت GitHub مفتاح `root` للخادم، «لأنه أسهل». كل action في الـ workflow يستطيع الآن أن يحذف كل شيء.', 'You gave GitHub the key of `root` on the server, “because it is easier”. Every action in the workflow can now delete everything.'), { show: 1 }),
    L(B('التحديثات تأتي إليك', 'Updates come to you'),
      B('ثبّتّ الأرقام، وهذا صحيح. لكن مشروعاً لا يتحدث سنة يجمع ثغرات معروفة، وتحديثه بعدها قفزة مخيفة. والحل **خطوات صغيرة، كثيرة، ومفحوصة**.\n\nو**Dependabot** يفعل ذلك: ملف `.github/dependabot.yml`، وكل أسبوع يفتح طلب دمج لكل مكتبة أو صورة أو action لها نسخة جديدة. وفحوصك تعمل عليه وحدها. خضراء؟ اقرأ ما تغير، وادمج.\n\nوفي المثال ثلاثة أنواع: `pip` و`docker` (سطر `FROM`) و`github-actions`. و`groups` يجمع المكتبات في طلب واحد، فلا تجد عشرين طلباً صباح الأحد.\n\nوكيف تقرأ الرقم؟ `1.4.2` إلى:\n\n- `1.4.3`: إصلاح. ادمج إن كانت الفحوص خضراء.\n- `1.5.0`: ميزة. انظر سريعاً في الملاحظات.\n- `2.0.0`: **شيء قديم قد لا يعمل**. اقرأ دليل الانتقال، وخصص له وقتاً.\n- وما يبدأ بصفر، مثل `0.165.0`: الرقم الأوسط قد يكسر. وFastAPI منها.\n\nهذا وعد من صاحب المكتبة، لا ضمان. **فاختباراتك هي الضمان**، وبدونها كل تحديث قمار.\n\nوصورة بايثون نفسها: `python:3.14-slim` تتغير وراء الاسم مع كل إصلاح أمني. أعد البناء كل شهر حتى إن لم تغير كوداً: `docker compose build --pull`.\n\nوفي Settings فعّل أيضاً Dependabot alerts وsecret scanning. الأول يخبرك بثغرة، والثاني بمفتاح رفعته بالخطأ.',
        'You fixed the numbers, and that is right. But a project that has no updates for a year collects known holes, and the update after that is a frightening jump. The way out is **small steps, many of them, and checked**.\n\n**Dependabot** does it: with a file `.github/dependabot.yml`, it opens a pull request each week for every library, image or action that has a new version. Your checks run on it by themselves. Are they green? Read what changed, and merge.\n\nThe example has three kinds: `pip`, `docker` (the `FROM` line) and `github-actions`. `groups` puts the libraries into one request, so that there are not twenty of them on a Sunday morning.\n\nHow do you read the number? From `1.4.2` to:\n\n- `1.4.3`: a repair. Merge it if the checks are green.\n- `1.5.0`: something new. Have a quick look at the notes.\n- `2.0.0`: **something old may not work any more**. Read how to move, and take time for it.\n- What starts with a zero, such as `0.165.0`: the middle number may break things. FastAPI is one of these.\n\nThis is a promise by the owner of the library, and no guarantee. **Your tests are the guarantee**, and without them each update is a gamble.\n\nAnd the image of Python itself: `python:3.14-slim` changes behind its name with each security repair. Build again each month, even if you changed no code: `docker compose build --pull`.\n\nIn the Settings, turn on Dependabot alerts and secret scanning too. The first one tells you about a hole, and the second one about a key that you pushed by mistake.'),
      `# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: pip
    directory: /
    schedule: { interval: weekly }
    groups:
      python: { patterns: ["*"] }        # all of the libraries in one pull request
  - package-ecosystem: docker
    directory: /
    schedule: { interval: weekly }
  - package-ecosystem: github-actions
    directory: /
    schedule: { interval: weekly }`,
      B('ثلاثون طلباً مفتوحاً منذ أشهر، فلم تعد تراها. خصص لها ربع ساعة كل أسبوع، أو اجعلها شهرية.', 'Thirty requests have been open for months, and you no longer see them. Give them a quarter of an hour each week, or let them come monthly.'), { show: 1 })
  ],
  practice: [
    P('ارفع `ci.yml` إلى مستودعك مع `check.py` و`requirements-dev.txt`، وافتح تبويب Actions.', 'Push `ci.yml` to your repository, with `check.py` and `requirements-dev.txt`, and open the tab Actions.', 'عمل `checks` أخضر، وعمل `image` مكتوب أمامه أنه تُخطي، لأنه لا رقم.', 'The job `checks` is green, and `image` says that it was skipped, because there is no version number.'),
    P('افتح طلب دمج فيه اختبار يفشل.', 'Open a pull request with a test that fails.', 'علامة حمراء بجانب الطلب. وفي Settings، ثم Rules، اجعل `checks` شرطاً للدمج.', 'A red mark next to the request. In Settings, then Rules, make `checks` a condition for merging.'),
    P('ضع الرقم `v0.0.1` وارفعه.', 'Set the version number `v0.0.1`, and push it.', 'بعد دقائق تظهر الصورة في Packages على صفحتك. خاصة، حتى تغير ذلك.', 'After some minutes the image shows under Packages on your page. It is private, until you change that.'),
    P('على ويندوز وحدك نجحت الاختبارات، وفشلت على GitHub؟ ابحث عن السبب في أول سطر أحمر.', 'The tests passed on your Windows, and failed at GitHub? Look for the reason on the first red line.', 'أشهرها: حرف كبير في اسم ملف، أو `\\` في مسار، أو مكتبة لم تكتبها. وبالعكس: على ويندوز تنقص `tzdata`.', 'The most common ones: a capital in the name of a file, a `\\` in a path, a library that you did not write down. And the other way round: on Windows `tzdata` is missing.'),
    P('ابحث في كل ملفات `.github` عن `${{` داخل سطر `run`.', 'Look through all files in `.github` for a `${{` on a `run` line.', 'كل ما يكتبه غيرك انقله إلى `env`.', 'Move all that others can write into `env`.'),
    P('أضف `dependabot.yml` وانتظر أول طلب، واقرأ ملاحظات الإصدار قبل أن تدمج.', 'Add `dependabot.yml`, wait for the first request, and read the release notes before you merge.', 'جملة واحدة تكتبها في الطلب: ماذا تغير، وهل يمسنا؟', 'One sentence that you write into the request: what changed, and does it concern us?')
  ],
  drills: [
    D(B('ابحث عن أسرار مكتوبة في ملف workflow. اكتب `leaks(text)` تعيد أرقام الأسطر (من 1). السطر سر مكشوف إن كان اسم المفتاح قبل `:` ينتهي بـ `password` أو `token` أو `key` أو `secret` (بأي حالة أحرف)، وقيمته ليست فارغة، ولا تبدأ بـ `${{`، وليست `true` أو `false`. وعلامات الاقتباس حول القيمة لا تغير شيئاً، والتعليق بعد ` #` ليس من القيمة، وسطر يبدأ بـ `#` لا يُحسب.', 'Find secrets that are written into a workflow file. Write `leaks(text)`, which returns the line numbers (from 1). A line is a leak if the name before the `:` ends with `password`, `token`, `key` or `secret` (in capitals or not), and its value is not empty, does not start with `${{`, and is not `true` or `false`. Quotes around the value change nothing, a comment after ` #` is not a part of the value, and a line that starts with `#` does not count.'),
      'def leaks(text):\n    return [n for n, line in enumerate(text.splitlines(), 1) if "password" in line]\n',
      { test: 'text = """env:\n  API_KEY: abc123\n  DB_PASSWORD: ${{ secrets.DB }}\n  # OLD_TOKEN: xyz\n  - password: "hunter2"   # to change\n  token:\n  persist-token: false\n  keyboard: arabic\n  SECRET: \\"${{ secrets.S }}\\"\n  ssh-key:   # comes later\n  Client_Secret: \'s3\'\n  url: https://example.com/?key=1\n"""\nassert leaks(text) == [2, 5, 11], leaks(text)\nassert leaks("") == []\nassert leaks("password: a#b") == [1], "a # inside of a value is no comment"' },
      [B('`name, sep, value = line.strip().removeprefix("- ").partition(":")`', '`name, sep, value = line.strip().removeprefix("- ").partition(":")`'), B('احذف التعليق بـ `re.split(r"(?:^|\\s)#", value)[0]`، ثم `strip()`، ثم علامات الاقتباس.', 'Take off the comment with `re.split(r"(?:^|\\s)#", value)[0]`, then `strip()`, and then the quotes.')],
      'import re\n\n\ndef leaks(text):\n    found = []\n    for number, line in enumerate(text.splitlines(), 1):\n        line = line.strip()\n        if line.startswith("#"):\n            continue\n        name, _, value = line.removeprefix("- ").partition(":")\n        value = re.split(r"(?:^|\\s)#", value)[0].strip().strip("\\"\'").strip()\n        if not name.lower().endswith(("password", "token", "key", "secret")):\n            continue\n        if value and not value.startswith("${{") and value.lower() not in ("true", "false"):\n            found.append(number)\n    return found\n'),
    D(B('ماذا يعمل؟ اكتب `plan(jobs, ref, results)`. `jobs` قاموس مرتب: اسم العمل إلى `{"needs": [...], "tags_only": True أو False}`. و`results` يقول هل ينجح كل عمل إن عمل (`True` أو `False`). تعيد قاموساً من الاسم إلى `"success"` أو `"failure"` أو `"skipped"`. العمل يُتخطى إن لم ينجح كل ما في `needs`، أو كان `tags_only` و`ref` لا يبدأ بـ `refs/tags/v`. وكل عمل يأتي بعد ما يحتاجه.', 'What runs? Write `plan(jobs, ref, results)`. `jobs` is a dictionary in order: from the name of a job to `{"needs": [...], "tags_only": True or False}`. `results` says whether each job goes well if it runs (`True` or `False`). It returns a dictionary from the name to `"success"`, `"failure"` or `"skipped"`. A job is skipped if not all of its `needs` were a success, or if it is `tags_only` and `ref` does not start with `refs/tags/v`. Each job comes after those that it needs.'),
      'def plan(jobs, ref, results):\n    return {name: "success" if results[name] else "failure" for name in jobs}\n',
      { test: 'jobs = {"checks": {"needs": [], "tags_only": False}, "image": {"needs": ["checks"], "tags_only": True}, "deploy": {"needs": ["image"], "tags_only": False}, "note": {"needs": ["checks"], "tags_only": False}}\ngood = dict.fromkeys(jobs, True)\nassert plan(jobs, "refs/tags/v1.4.0", good) == dict.fromkeys(jobs, "success")\nassert plan(jobs, "refs/heads/main", good) == {"checks": "success", "image": "skipped", "deploy": "skipped", "note": "success"}, plan(jobs, "refs/heads/main", good)\nassert plan(jobs, "refs/tags/v1.4.0", good | {"checks": False}) == {"checks": "failure", "image": "skipped", "deploy": "skipped", "note": "skipped"}\nassert plan(jobs, "refs/tags/v1.4.0", good | {"image": False})["deploy"] == "skipped"\nassert plan(jobs, "refs/tags/beta", good)["image"] == "skipped"\nassert plan(jobs, "refs/heads/v2", good)["image"] == "skipped", "a branch is no tag"' },
      [B('ابن القاموس `state` خطوة خطوة، واسأل عن كل `need` فيه.', 'Build the dictionary `state` step by step, and look each `need` up in it.'), B('`all(state[need] == "success" for need in job["needs"])`', '`all(state[need] == "success" for need in job["needs"])`')],
      'def plan(jobs, ref, results):\n    state = {}\n    for name, job in jobs.items():\n        ready = all(state[need] == "success" for need in job["needs"])\n        allowed = not job["tags_only"] or ref.startswith("refs/tags/v")\n        if not (ready and allowed):\n            state[name] = "skipped"\n        else:\n            state[name] = "success" if results[name] else "failure"\n    return state\n'),
    D(B('اكتب `image_tags(repository, ref)`. لرقم إصدار كامل مثل `refs/tags/v1.4.2` تعيد اسمين: `ghcr.io/owner/name:1.4.2` ثم `ghcr.io/owner/name:1.4`، بحروف صغيرة. ولنسخة تجربة مثل `v1.5.0-beta.1` الاسم الكامل وحده. ولأي شيء آخر قائمة فارغة. و`repository` يجب أن يكون `owner/name`، وإلا `ValueError`.', 'Write `image_tags(repository, ref)`. For a full version number such as `refs/tags/v1.4.2` it returns two names: `ghcr.io/owner/name:1.4.2` and then `ghcr.io/owner/name:1.4`, in small letters. For a trial version such as `v1.5.0-beta.1` it returns only the full one. For anything else it returns an empty list. The `repository` must be `owner/name`, or it is a `ValueError`.'),
      'def image_tags(repository, ref):\n    version = ref.split("/")[-1].strip("v")\n    return [f"ghcr.io/{repository}:{version}"]\n',
      { test: 'assert image_tags("Sara-Tea/Shop", "refs/tags/v1.4.2") == ["ghcr.io/sara-tea/shop:1.4.2", "ghcr.io/sara-tea/shop:1.4"]\nassert image_tags("a/b", "refs/tags/v1.5.0-beta.1") == ["ghcr.io/a/b:1.5.0-beta.1"]\nassert image_tags("a/b", "refs/tags/v10.20.30")[1] == "ghcr.io/a/b:10.20"\nfor ref in ("refs/heads/main", "refs/heads/v1.4.2", "refs/pull/7/merge", "refs/tags/v2", "refs/tags/1.4.2", "refs/tags/v1.4.2x", "refs/tags/v1.4.2-"):\n    assert image_tags("a/b", ref) == [], ref\nfor bad in ("shop", "a/b/c", "/shop", "a/"):\n    try:\n        image_tags(bad, "refs/tags/v1.0.0")\n    except ValueError:\n        continue\n    raise AssertionError(bad)' },
      [B('نمط واحد: `refs/tags/v((\\d+\\.\\d+)\\.\\d+)(-[0-9A-Za-z.]+)?` مع `fullmatch`.', 'One pattern: `refs/tags/v((\\d+\\.\\d+)\\.\\d+)(-[0-9A-Za-z.]+)?` with `fullmatch`.'), B('افحص `repository` قبل النمط، فالخطأ فيه خطأ دائماً.', 'Check the `repository` before the pattern, because a mistake in it is always a mistake.')],
      'import re\n\n\ndef image_tags(repository, ref):\n    if not re.fullmatch(r"[^/]+/[^/]+", repository):\n        raise ValueError(f"{repository!r} is not owner/name")\n    match = re.fullmatch(r"refs/tags/v((\\d+\\.\\d+)\\.\\d+)(-[0-9A-Za-z.]+)?", ref)\n    if not match:\n        return []\n    name = f"ghcr.io/{repository.lower()}"\n    full, short, trial = match.groups()\n    return [f"{name}:{full}{trial}"] if trial else [f"{name}:{full}", f"{name}:{short}"]\n'),
    D(B('ابحث عن الحقن. اكتب `injections(steps)`. كل خطوة قاموس فيه `"name"` وقد يكون فيه `"run"` (نص، وقد يكون من عدة أسطر) و`"env"`. الخطر: `${{ … }}` **داخل `run`** فيه نص يكتبه غيرك: أي شيء يبدأ بـ `github.event.`، أو `github.head_ref`. و`github.sha` و`github.repository` و`secrets.X` لا تُحسب هنا. وفي `env` كل شيء مسموح. تعيد قائمة `(اسم الخطوة، التعبير)` بترتيب ظهورها، والتعبير بلا مسافات حوله.', 'Look for injections. Write `injections(steps)`. Each step is a dictionary with a `"name"`, and maybe a `"run"` (a text, perhaps of several lines) and an `"env"`. The danger is a `${{ … }}` **inside of a `run`** with a text that others write: anything that starts with `github.event.`, or `github.head_ref`. `github.sha`, `github.repository` and `secrets.X` do not count here. In `env` everything is allowed. It returns a list of `(name of the step, the expression)`, in the order in which they come, with the expression without spaces around it.'),
      'def injections(steps):\n    return [(s["name"], "github.event") for s in steps if "github.event" in str(s)]\n',
      { test: 'steps = [{"name": "get", "uses": "actions/checkout@v7"},\n {"name": "greet", "run": "echo \\"${{ github.event.pull_request.title }}\\""},\n {"name": "safe", "env": {"T": "${{ github.event.issue.body }}"}, "run": "echo \\"$T\\""},\n {"name": "two", "run": "a ${{github.head_ref}}\\nb ${{ github.sha }} ${{ secrets.KEY }}\\nc ${{  github.event.comment.body  }}"},\n {"name": "words", "run": "echo github.event.name is a name"},\n {"name": "tag", "run": "docker build -t ${{ github.ref_name }} ."}]\nr = injections(steps)\nassert r == [("greet", "github.event.pull_request.title"), ("two", "github.head_ref"), ("two", "github.event.comment.body")], r\nassert injections([]) == []' },
      [B('`re.findall(r"\\$\\{\\{\\s*(.+?)\\s*\\}\\}", step.get("run", ""))`', '`re.findall(r"\\$\\{\\{\\s*(.+?)\\s*\\}\\}", step.get("run", ""))`'), B('`startswith(("github.event.", "github.head_ref"))`', '`startswith(("github.event.", "github.head_ref"))`')],
      'import re\n\n\ndef injections(steps):\n    found = []\n    for step in steps:\n        for text in re.findall(r"\\$\\{\\{\\s*(.+?)\\s*\\}\\}", step.get("run", "")):\n            if text.startswith(("github.event.", "github.head_ref")):\n                found.append((step["name"], text))\n    return found\n'),
    D(B('وصل طلب تحديث. اكتب `advice(old, new, green)` والأرقام مثل `"1.4.2"`. إن كانت الفحوص ليست خضراء: `"fix first"`. وإن كان `new` ليس أعلى من `old`: `ValueError`. ثم: تغير الرقم الأول: `"read the guide"`. وتغير الأوسط: `"read the notes"`، **إلا** إن كان الأول صفراً: `"read the guide"`. وتغير الأخير وحده: `"merge"`. ورقم من جزأين مثل `"1.4"` يعني `1.4.0`.', 'A request for an update has arrived. Write `advice(old, new, green)`, with numbers such as `"1.4.2"`. If the checks are not green: `"fix first"`. If `new` is not higher than `old`: a `ValueError`. Then: the first number changed: `"read the guide"`. The middle one changed: `"read the notes"`, **unless** the first one is zero: `"read the guide"`. Only the last one changed: `"merge"`. A number of two parts such as `"1.4"` means `1.4.0`.'),
      'def advice(old, new, green):\n    if old.split(".")[0] != new.split(".")[0]:\n        return "read the guide"\n    return "merge" if green else "fix first"\n',
      { test: 'assert advice("1.4.2", "1.4.3", True) == "merge"\nassert advice("1.4.2", "1.5.0", True) == "read the notes"\nassert advice("1.4.2", "2.0.0", True) == "read the guide"\nassert advice("0.164.0", "0.165.0", True) == "read the guide", "before 1.0 the middle number may break things"\nassert advice("0.165.0", "0.165.1", True) == "merge"\nassert advice("1.9", "1.10.0", True) == "read the notes", "ten is more than nine"\nassert advice("1.4", "1.4.1", True) == "merge"\nassert advice("1.4.2", "2.0.0", False) == "fix first"\nfor old, new in (("1.10.0", "1.9.0"), ("1.4", "1.4.0"), ("2.0.0", "2.0.0")):\n    for green in (True, False):\n        try:\n            advice(old, new, green)\n        except ValueError:\n            continue\n        raise AssertionError((old, new, green))' },
      [B('دالة صغيرة تعيد tuple من ثلاثة أعداد، وتكمل بالأصفار: `(parts + [0, 0])[:3]`.', 'A small function that returns a tuple of three numbers, and fills up with zeros: `(parts + [0, 0])[:3]`.'), B('افحص `ValueError` قبل `green`: رقم أقدم خطأ مهما كانت الفحوص.', 'Check for the `ValueError` before `green`: a lower number is wrong, whatever the checks say.')],
      'def numbers(version):\n    parts = [int(part) for part in version.split(".")]\n    return tuple((parts + [0, 0])[:3])\n\n\ndef advice(old, new, green):\n    before, after = numbers(old), numbers(new)\n    if after <= before:\n        raise ValueError(f"{new} is not higher than {old}")\n    if not green:\n        return "fix first"\n    if before[0] != after[0]:\n        return "read the guide"\n    if before[1] != after[1]:\n        return "read the guide" if before[0] == 0 else "read the notes"\n    return "merge"\n')
  ],
  code: [
    C(B('إصدار نسخة بأمر واحد، بعد فحص كل شيء', 'Release a version with one command, after checking everything'), `# release.py: python release.py 1.4.0 "faster report"
import re
import subprocess
import sys

def git(*words):
    return subprocess.run(["git", *words], check=True, capture_output=True, text=True).stdout.strip()

if len(sys.argv) != 3 or not re.fullmatch(r"\\d+\\.\\d+\\.\\d+", sys.argv[1]):
    sys.exit('python release.py 1.4.0 "what is new"')
version, note = sys.argv[1:]

if git("status", "--porcelain"):
    sys.exit("commit your changes first")
if git("branch", "--show-current") != "main":
    sys.exit("release from main")
git("fetch", "--tags", "origin")
if git("rev-parse", "HEAD") != git("rev-parse", "origin/main"):
    sys.exit("your main and that of GitHub are not the same: pull or push first")
if f"v{version}" in git("tag").splitlines():
    sys.exit(f"v{version} exists already; a number is never used twice")
if subprocess.run([sys.executable, "check.py"]).returncode:
    sys.exit("the checks failed")

git("tag", "-a", f"v{version}", "-m", note)
git("push", "origin", f"v{version}")
print(f"v{version} is on its way; watch the tab Actions, and then: ./deploy.sh {version}")`, {}),
    C(B('أمر واحد فقط لمفتاح النشر (على الخادم)', 'Only one command for the key of the release (on the server)'), `# /home/deploy/.ssh/authorized_keys: one line for the key of GitHub
restrict,command="/home/deploy/shop/from-github.sh" ssh-ed25519 AAAA...the-public-key... github-actions

# /home/deploy/shop/from-github.sh: whatever was asked for, only a version number gets through
#!/bin/sh
set -eu
version="$(printf '%s' "\${SSH_ORIGINAL_COMMAND:-}" | grep -oE '[0-9]+\\.[0-9]+\\.[0-9]+$' || true)"
[ -n "$version" ] || { echo "only: deploy.sh 1.4.0"; exit 1; }
exec /home/deploy/shop/deploy.sh "$version"`, { show: 1 })
  ],
  words: [
    W('continuous integration', 'فحص كل تغيير آلياً عند رفعه', 'to check each change as soon as it is pushed', 'Continuous integration found the mistake.'),
    W('workflow job', 'عمل واحد داخل ملف GitHub Actions', 'one part of a workflow, on its own computer', 'The second workflow job builds the image.'),
    W('to skip', 'يتخطى', 'to leave something out', 'GitHub skips the second job.'),
    W('capital letter', 'حرف كبير', 'a large letter such as A', 'There is no capital letter in the name.'),
    W('to push', 'يرفع إلى GitHub أو إلى السجل', 'to send your work to a server', 'I push the tag, and the build starts.'),
    W('permission', 'إذن، صلاحية', 'what somebody is allowed to do', 'This job needs one more permission.')
  ],
  read: [
    R('GitHub Docs: Secure use reference', 'https://docs.github.com/en/actions/reference/security/secure-use', 'اقرأ قسمي script injections وthird-party actions. وفيهما المثال نفسه الذي في الدرس الثالث.', 'Read the parts on script injections and on third-party actions. They have the same example as the third lesson.'),
    R('GitHub Docs: Working with the Container registry', 'https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry', 'كيف تدخل، وترفع، وتأخذ، وماذا يكون عاماً. اقرأه مع أول رقم تصدره.', 'How to log in, push and pull, and what is public. Read it with the first version that you release.')
  ],
  challenge: B('أضف إلى الـ workflow خطوة بعد بناء الصورة وقبل رفعها: تشغلها حاوية، وتنتظر `/health` حتى تجيب، ثم توقفها. فالصورة التي لا تبدأ لا تصل إلى السجل. جرّب السكربت على جهازك أولاً.',
    'Add a step to the workflow, after the image is built and before it is pushed: run a container of it, wait until `/health` answers, and stop it. An image that does not start never reaches the registry. Try the script on your own computer first.'),
  quiz: [
    Q(B('رفعت commit إلى `main` بلا رقم إصدار. ماذا يعمل من ملف الدرس؟', 'You pushed a commit to `main`, without a version number. What runs of the file in the lesson?'), [B('`checks` وحده', 'Only `checks`'), B('`checks` ثم `image`', '`checks`, and then `image`'), B('`image` وحده', 'Only `image`'), B('لا شيء حتى تفتح طلب دمج', 'Nothing, until you open a pull request')], B('العمل image فيه شرط: أن يبدأ المرجع بـ refs/tags/v. فيُتخطى عند الرفع العادي، ويعمل checks وحده.', 'The job image has a condition: the reference must start with refs/tags/v. At a normal push it is skipped, and checks runs alone.')),
    Q(B('ماذا يمنع السطر `needs: checks`؟', 'What does the line `needs: checks` prevent?'), [B('رفع صورة فشلت اختباراتها', 'Pushing an image when its tests failed'), B('تشغيل عملين على جهاز واحد', 'Running two jobs on one computer'), B('أن يعمل الفحص مرتين لكل رفع', 'Running the check twice for a push'), B('وصول العمل الثاني إلى الأسرار', 'Letting the second job see the secrets')], B('بدون needs يبدأ العملان معاً، فقد تُرفع الصورة والاختبار ما زال يفشل بجانبها. ومعه ينتظر الثاني نجاح الأول.', 'Without needs, both start together, and the image can be pushed while a test is failing beside it. With it, the second one waits until the first went well.')),
    Q(B('فتح غريب طلب دمج من نسخته، وفي الـ workflow سر. ماذا يحدث؟', 'A stranger opens a pull request from a fork, and your workflow has a secret. What happens?'), [B('السر لا يصل إلى هذا التشغيل', 'This run does not get the secret'), B('السر يصل، لكنه مخفي بنجوم', 'It gets the secret, behind stars'), B('يعمل فقط بعد أن تكتب السر ثانية', 'It runs only after you type the secret again'), B('يُرفض الطلب تلقائياً', 'The request is refused by itself')], B('GitHub لا يعطي أسرارك لتشغيل جاء من fork. وإلا أضاف أي شخص سطراً يرسلها إليه. فاجعل الفحوص لا تحتاج إلى أسرار.', 'GitHub does not give your secrets to a run that came from a fork. Otherwise anyone could add a line that sends them away. So write checks that need no secrets.')),
    Q(B('أي سطر آمن مع عنوان كتبه غيرك؟', 'Which line is safe with a title that somebody else wrote?'), [B('`run: echo "$TITLE"` مع `env`', '`run: echo "$TITLE"` with `env`'), B('`run: echo "${{ github.event.issue.title }}"`', '`run: echo "${{ github.event.issue.title }}"`'), B('`run: echo \'${{ github.event.issue.title }}\'`', '`run: echo \'${{ github.event.issue.title }}\'`'), B('`run: echo ${{ github.event.issue.title }}`', '`run: echo ${{ github.event.issue.title }}`')], B('التعبير بين الأقواس يُلصق في الأمر قبل أن يقرأه shell، فأي علامة اقتباس في العنوان تنهي النص. والمتغير يُقرأ بعد فهم الأمر.', 'The expression in the brackets is pasted into the command before the shell reads it, so any quote in the title ends the text. A variable is read after the command was understood.')),
    Q(B('وجدت خطأ في الصورة `1.4.0` بعد ساعة من رفعها. ماذا تفعل؟', 'You find a mistake in the image `1.4.0`, one hour after the push. What do you do?'), [B('تصدر `1.4.1`', 'Release `1.4.1`'), B('ترفع الصورة المصلحة بالرقم نفسه', 'Push the repaired image with the same number'), B('تحذف الرقم من Git وتعيده', 'Delete the tag in Git, and set it again'), B('تعدل الملف داخل الحاوية', 'Edit the file inside of the container')], B('رقم واحد يعني شيئاً واحداً إلى الأبد. لو أعدته، كان عند بعض الخوادم الأول وعند بعضها الثاني، ولا أحد يعرف.', 'One number means one thing forever. If you used it again, some servers would have the first one and some the second one, and nobody would know.')),
    Q(B('FastAPI من `0.165.0` إلى `0.166.0`، والفحوص خضراء. ما الصواب؟', 'FastAPI goes from `0.165.0` to `0.166.0`, and the checks are green. What is right?'), [B('تقرأ ما تغير ثم تدمج', 'Read what changed, and then merge'), B('تدمج فوراً، فهو إصلاح صغير', 'Merge at once; it is a small repair'), B('ترفض، فلا تحديث قبل 1.0', 'Refuse it; no updates before 1.0'), B('تنتظر حتى يصل الرقم إلى 1.0.0', 'Wait until the number reaches 1.0.0')], B('قبل 1.0 قد يكسر الرقم الأوسط شيئاً قديماً. الفحوص الخضراء دليل جيد، وقراءة الملاحظات دقيقتان.', 'Before 1.0 the middle number can break something old. Green checks are good evidence, and reading the notes takes two minutes.')),
    T(B('ما الاسم الذي يصل إلى السكربت؟ الرقم `v1.4.0`، والسطر `version="${TAG#v}"`. ما قيمة `version`؟', 'The tag is `v1.4.0`, and the line is `version="${TAG#v}"`. What is the value of `version`?'), ['1.4.0'], B('الشكل ${TAG#v} في shell يحذف الحرف v من البداية إن وُجد. وفي بايثون يقابله removeprefix.', 'In the shell, ${TAG#v} takes the v off the start, if there is one. In Python the same is removeprefix.'), null, 'print("v1.4.0".removeprefix("v"))'),
    T(B('ما اسم الملف الذي يشغّل Dependabot؟ (المسار كاملاً)', 'Which file turns on Dependabot? (the full path)'), ['.github/dependabot.yml', '.github/dependabot.yaml'], B('الملف .github/dependabot.yml. فيه لكل نوع (pip أو docker أو github-actions) المجلد، وكم مرة يبحث.', 'The file .github/dependabot.yml. For each kind (pip, docker or github-actions) it has the folder, and how often to look.')),
    O(B('رتّب طريق التغيير من جهازك إلى العميل.', 'Put the way of a change from your computer to the customer in order.'), [B('طلب دمج، وفحوص خضراء', 'A pull request, with green checks'), B('دمج إلى `main`', 'Merge into `main`'), B('رقم إصدار: `v1.4.0`', 'A version number: `v1.4.0`'), B('صورة في السجل بالرقم نفسه', 'An image in the registry, with the same number'), B('`./deploy.sh 1.4.0` على الخادم', '`./deploy.sh 1.4.0` on the server')], B('كل خطوة تحتاج إلى نجاح ما قبلها. والرقم واحد من Git إلى /health، فتعرف دائماً ما الذي يعمل عند العميل.', 'Each step needs the success of the one before. The number is the same from Git to /health, so you always know what is running at the customer.'))
  ]
};
