// Python week 23, day 1 — a first call to a language model: the request, reading the reply, tokens and cost, errors, one function for the whole program.
// Checked 2026-12-30: anthropic 1.0.0 against Ollama 0.40.19 (qwen2.5:3b) and against a local server that answers 401, 400, 429, 529 and a refusal; prices from platform.claude.com on that day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const fake = `from types import SimpleNamespace as Obj

def reply(text, stop="end_turn", used=(20, 8), thinking=False):
    blocks = [Obj(type="thinking", thinking="")] if thinking else []
    if text:
        blocks.append(Obj(type="text", text=text))
    return Obj(content=blocks, stop_reason=stop, usage=Obj(input_tokens=used[0], output_tokens=used[1]))
`;
const client = `
class FakeClient:
    """Stands in for anthropic.Anthropic(): ready answers, and it remembers each request."""
    def __init__(self, *answers):
        self.answers, self.asked, self.messages = list(answers), [], self

    def create(self, **request):
        self.asked.append(request)
        answer = self.answers.pop(0)
        if isinstance(answer, Exception):
            raise answer
        return answer
`;
module.exports = {
  title: B('أول نداء لنموذج لغوي', 'A first call to a language model'),
  goal: B('تنادي نموذجاً لغوياً من بايثون، مدفوعاً أو مجانياً على جهازك، وتقرأ رده قراءة صحيحة، وتعرف كم كلّف ومتى لا يصلح.',
    'You call a language model from Python, a paid one or a free one on your own computer, read its reply correctly, and know what it cost and when it cannot be used.'),
  learn: [
    L(B('الطلب', 'The request'),
      B('**النموذج اللغوي** برنامج قرأ نصوصاً كثيرة جداً، ويكتب التكملة الأرجح لما تعطيه. يفهم رسالة عميل ويلخصها ويصنفها، وهذا ما عجزت عنه كل دوال النصوص التي كتبتها. لكنه لا يبحث في بياناتك، ولا يحسب بدقة، وقد يخطئ بثقة.\n\nوأنت تناديه كأي API من الأسبوع 13، والمكتبة الرسمية تختصر العمل:\n\n```\npython -m pip install anthropic\n```\n\nفي كل طلب ثلاثة أشياء لازمة:\n\n- `model`: اسم النموذج.\n- `max_tokens`: أقصى طول للرد. حد أمان.\n- `messages`: قائمة رسائل، لكل منها `role` و`content`.\n\nو`system` تعليمات تحكم المحادثة كلها: من هو، وماذا يفعل، وبأي شكل يرد.\n\n**طريقان، والكود واحد:**\n\n| | Claude | نموذج على جهازك |\n|---|---|---|\n| ما تحتاج | مفتاح، ورصيد يبدأ من 5 دولارات | برنامج [Ollama](https://ollama.com) المجاني |\n| الجودة | عالية | تكفي للتعلم والمهام البسيطة |\n| أين تذهب البيانات | إلى الشركة | لا تخرج |\n\nللطريق الثاني: ثبّت Ollama، ثم `ollama pull qwen2.5:3b` (نحو 2 جيجابايت)، ثم غيّر سطراً واحداً كما في المثال. ابدأ به إن شئت؛ كل ما في هذا الأسبوع يعمل عليه إلا ما نذكره.\n\nوالمفتاح في `.env` كما تعلمت، ولا يُكتب في الكود أبداً. وفي حسابك اضبط **حداً للإنفاق** قبل أول طلب.',
        'A **language model** is a program that has read a very large amount of text, and writes the most likely continuation of what you give it. It understands the message of a customer, makes it shorter and sorts it, and none of the text functions that you wrote could do that. But it does not look into your data, it does not calculate exactly, and it can be wrong with great confidence.\n\nYou call it like any API from week 13, and the official library makes the work shorter:\n\n```\npython -m pip install anthropic\n```\n\nThree things are needed in each request:\n\n- `model`: the name of the model.\n- `max_tokens`: the greatest length of the reply. A safety limit.\n- `messages`: a list of messages, each with a `role` and a `content`.\n\nThe `system` text rules the whole conversation: who it is, what it does, and in which form it answers.\n\n**There are two ways, with the same code:**\n\n| | Claude | A model on your computer |\n|---|---|---|\n| What you need | a key, and credit from 5 dollars on | the free program [Ollama](https://ollama.com) |\n| Quality | high | enough to learn, and for simple jobs |\n| Where the data goes | to the company | it does not leave |\n\nFor the second way: install Ollama, run `ollama pull qwen2.5:3b` (about 2 GB), and then change one line, as in the example. Start with it if you like; all of this week works on it, except where we say so.\n\nThe key goes into `.env`, as you learned, and never into the code. In your account, set a **spending limit** before the first request.'),
      `# ask.py
import anthropic
from dotenv import load_dotenv

load_dotenv()                                     # ANTHROPIC_API_KEY=... in .env
client = anthropic.Anthropic()                    # finds the key by itself
MODEL = "claude-opus-5-6"

# the free way, on your own computer: these two lines in place of the two above
# client = anthropic.Anthropic(base_url="http://localhost:11434", api_key="ollama")
# MODEL = "qwen2.5:3b"

response = client.messages.create(
    model=MODEL,
    max_tokens=2000,
    system="You help the staff of an online shop. Answer in one short sentence.",
    messages=[{"role": "user", "content": "What is the capital of Saudi Arabia?"}],
)
for block in response.content:
    if block.type == "text":
        print(block.text)                         # Riyadh is the capital of Saudi Arabia.
print(response.stop_reason, response.usage.input_tokens, response.usage.output_tokens)`,
      B('سألته: ما ناتج 48271 × 3964؟ أجاب نموذج صغير فوراً `189909804`، والصحيح `191346244`. الحساب لبايثون، وفهم الكلام للنموذج.', 'We asked: what is 48271 × 3964? A small model answered `189909804` at once, and the right number is `191346244`. Calculating is for Python, and understanding language is for the model.')),
    L(B('اقرأ الرد بأمان', 'Read the reply safely'),
      B('الرد ليس نصاً، بل كائن فيه ثلاثة أشياء تهمك:\n\n**1. `content` قائمة قطع**، ولكل قطعة `type`. النص في قطع `text`. وقد تسبقها قطعة `thinking`، فالنماذج الحديثة تفكر قبل أن تجيب. لذلك هذا السطر المشهور ينكسر:\n\n```\nresponse.content[0].text\n# AttributeError: \'ThinkingBlock\' object has no attribute \'text\'\n```\n\nخذ القطع التي نوعها `text` فقط.\n\n**2. `stop_reason` لماذا توقف؟** افحصه قبل أن تستعمل النص:\n\n| القيمة | المعنى | ما تفعل |\n|---|---|---|\n| `end_turn` | انتهى طبيعياً | استعمله |\n| `max_tokens` | وصل إلى الحد، والنص مقطوع | ارفع الحد، ولا تستعمل النصف |\n| `refusal` | رفض الطلب | إلى موظف |\n| `tool_use` | يطلب أداة | درس اليوم الثالث |\n\nالطلب المقطوع والمرفوض كلاهما رمزه 200. فلا خطأ يرتفع، وإن لم تفحص أرسلت إلى عميلك نصف جملة.\n\nوالتفكير يُحسب من `max_tokens`. فحد صغير مثل 50 قد يُنفق كله في التفكير، ويأتي الرد بلا نص.\n\n**3. `usage`** كم استُهلك. وهو الدرس التالي.\n\nفي هذه الصفحة لا يوجد نموذج، فنستعمل بديلاً له شكل الرد نفسه، كما تعلمت في اليوم الثاني من الأسبوع الماضي. وكذلك ستختبر كودك: بلا مفتاح ولا تكلفة.',
        'The reply is not a text. It is an object, and three things in it matter to you:\n\n**1. `content` is a list of blocks**, each with a `type`. The text is in the `text` blocks. A `thinking` block can come before them, because newer models think before they answer. So this well-known line breaks:\n\n```\nresponse.content[0].text\n# AttributeError: \'ThinkingBlock\' object has no attribute \'text\'\n```\n\nTake only the blocks of the type `text`.\n\n**2. `stop_reason`: why did it stop?** Check it before you use the text:\n\n| Value | Meaning | What you do |\n|---|---|---|\n| `end_turn` | it came to its end | use it |\n| `max_tokens` | it reached the limit, and the text is cut | raise the limit; do not use the half |\n| `refusal` | it refused | hand it to a person |\n| `tool_use` | it asks for a tool | the lesson of day 3 |\n\nA reply that is cut and one that is refused both come with the code 200. So no error goes up, and if you do not check, your customer gets half a sentence.\n\nThe thinking counts towards `max_tokens`. A small limit such as 50 can be used up by the thinking, and then the reply has no text at all.\n\n**3. `usage`** says how much was used. That is the next lesson.\n\nThere is no model on this page, so we use a stand-in with the same shape of reply, as you learned on day 2 of last week. You will test your own code in the same way: with no key and no cost.'),
      fake + `
class NoAnswer(Exception):
    """The model answered, but not with something that we can use."""

def text_of(response):
    if response.stop_reason != "end_turn":
        raise NoAnswer(f"stopped early: {response.stop_reason}")
    text = "".join(block.text for block in response.content if block.type == "text").strip()
    if not text:
        raise NoAnswer("the reply has no text")
    return text

for response in (
    reply("Riyadh."),
    reply("Riyadh.", thinking=True),
    reply("Dear customer, your order will arr", stop="max_tokens"),
    reply("", stop="refusal"),
):
    try:
        print("use it: ", text_of(response))
    except NoAnswer as problem:
        print("to staff:", problem)`,
      B('`response.content[0].text` في مئة مثال على الإنترنت. يعمل حتى يفكر النموذج مرة، ثم يتوقف برنامجك ليلاً.', '`response.content[0].text` is in a hundred examples on the internet. It works until the model thinks once, and then your program stops in the night.'), { run: 1 }),
    L(B('الرموز والتكلفة', 'Tokens and cost'),
      B('النموذج لا يقرأ كلمات بل **رموزاً** (tokens): قطعاً من الكلمات. وأنت تدفع لكل رمز، والسعر لكل مليون. وللداخل سعر وللخارج سعر أعلى منه خمس مرات.\n\nأسعار Claude في 30 ديسمبر 2026، بالدولار لكل مليون رمز:\n\n| النموذج | الداخل | الخارج | لأي عمل |\n|---|---|---|---|\n| `claude-opus-5-6` | 4 | 20 | الصعب، ونقطة البداية |\n| `claude-sonnet-5-6` | 2 | 10 | الكثير اليومي |\n| `claude-haiku-5-5` | 0.10 | 0.50 | البسيط والكثير جداً |\n\nراجع [صفحة الأسعار](https://platform.claude.com/docs/en/about-claude/pricing) قبل أن تحسب لعميل، فهي تتغير.\n\nما الذي يجعل الفاتورة تكبر؟\n\n- **تعليمات طويلة** تُرسل مع كل طلب.\n- **محادثة طويلة** تُرسل كلها كل مرة (غداً).\n- **التفكير** يُحسب من الخارج، ولو لم تره.\n- العربية كثيراً ما تأخذ رموزاً أكثر من الإنجليزية للمعنى نفسه.\n\nوبعضه في يدك: `output_config={"effort": "low"}` يقلل التفكير للمهام السهلة. واطلب رداً قصيراً صراحة.\n\nلا تخمّن. `response.usage` يعطيك الرقم الحقيقي لكل طلب: جرّب عشرين رسالة حقيقية، واحسب المتوسط، ثم اضربه في عدد رسائل الشهر. واحسب بـ `Decimal`.',
        'A model does not read words but **tokens**: pieces of words. You pay for each token, and the price is for a million of them. What goes in has one price, and what comes out has another, five times as high.\n\nThe prices of Claude on December 30th, 2026, in dollars for a million tokens:\n\n| Model | In | Out | For which work |\n|---|---|---|---|\n| `claude-opus-5-6` | 4 | 20 | the hard work, and where you start |\n| `claude-sonnet-5-6` | 2 | 10 | the daily bulk |\n| `claude-haiku-5-5` | 0.10 | 0.50 | simple things in very large numbers |\n\nLook at the [page of prices](https://platform.claude.com/docs/en/about-claude/pricing) before you work out an offer for a customer, because they change.\n\nWhat makes the bill grow?\n\n- **Long instructions** that go with each request.\n- **A long conversation**, all of which is sent each time (tomorrow).\n- **The thinking** counts as output, even if you do not see it.\n- Arabic often takes more tokens than English for the same meaning.\n\nSome of it is in your hands: `output_config={"effort": "low"}` makes the model think less, for easy jobs. And ask for a short answer in so many words.\n\nDo not guess. `response.usage` gives you the real number for each request: try twenty real messages, work out the average, and multiply it by the messages of a month. Calculate with `Decimal`.'),
      `from decimal import Decimal, ROUND_HALF_UP

# dollars for a million tokens (in, out), on 2026-12-30: look at the page of prices
PRICES = {
    "claude-opus-5-6": (Decimal("4"), Decimal("20")),
    "claude-sonnet-5-6": (Decimal("2"), Decimal("10")),
    "claude-haiku-5-5": (Decimal("0.10"), Decimal("0.50")),
}
RIYALS = Decimal("3.75")

def cost(model, tokens_in, tokens_out):
    price_in, price_out = PRICES[model]
    return (tokens_in * price_in + tokens_out * price_out) / 1_000_000

# a job: 6000 customer messages in a month, 700 tokens in and 150 out for each
for model in PRICES:
    month = cost(model, 700, 150) * 6000 * RIYALS
    print(f"{model:<18} {month.quantize(Decimal('0.01'), ROUND_HALF_UP):>8} riyals a month")

print("instructions of 5000 tokens in place of 500 add",
      (cost("claude-opus-5-6", 4500, 0) * 6000 * RIYALS).quantize(Decimal("0.01")), "riyals")`,
      B('حسبت التكلفة على الرسائل وحدها، ونسيت التعليمات الطويلة التي تُرسل مع كل واحدة منها.', 'You worked out the cost from the messages alone, and forgot the long instructions that go with each one of them.'), { run: 1 }),
    L(B('حين يفشل النداء', 'When the call fails'),
      B('هو نداء عبر الشبكة، ويفشل كما تفشل كلها. والمكتبة تعيد المحاولة **مرتين** وحدها عند الزحام وأخطاء الخادم وانقطاع الشبكة. فلا تكتب حلقة إعادة حولها.\n\nوما يصل إليك بعد ذلك له نوع:\n\n| الخطأ | السبب | ما تفعل |\n|---|---|---|\n| `AuthenticationError` | المفتاح خاطئ | أوقف البرنامج، وأخبر المسؤول |\n| `BadRequestError` | الطلب نفسه خاطئ | أصلح الكود؛ الإعادة لا تفيد |\n| `RateLimitError` | طلبات كثيرة | اترك العمل للجولة القادمة |\n| `APIConnectionError` | لا شبكة، أو انتهى الوقت | مثلها |\n| `APIStatusError` | كل رمز آخر، ومنه 529 مزدحم | مثلها |\n\nالترتيب مهم: الخاص أولاً والعام أخيراً، فالأول الذي يطابق هو الذي يعمل.\n\n**والمهلة:** الافتراضي عشر دقائق. لصفحة ينتظرها إنسان اجعلها أقصر:\n\n```\nclient = anthropic.Anthropic(timeout=60, max_retries=2)\n```\n\nوالسؤال الأهم: **ماذا يحدث للعمل إن لم يجب النموذج؟** رسالة العميل لا تضيع. تبقى في الجدول بحالة `new`، وتعود إليها الجولة القادمة. هذا ما بنيته في الأسبوع 20 نفسه، والنموذج خطوة فيه.',
        'It is a call over the network, and it fails as they all do. The library tries again **twice** by itself when the server is busy, has an error, or the network is down. So do not write a loop of retries around it.\n\nWhat reaches you after that has a type:\n\n| Error | Reason | What you do |\n|---|---|---|\n| `AuthenticationError` | the key is wrong | stop the program, and tell the person in charge |\n| `BadRequestError` | the request itself is wrong | repair the code; trying again does not help |\n| `RateLimitError` | too many requests | leave the work for the next round |\n| `APIConnectionError` | no network, or out of time | the same |\n| `APIStatusError` | each other code, such as 529, too busy | the same |\n\nThe order matters: the special one first and the general one last, because the first that matches is the one that runs.\n\n**The timeout** is ten minutes unless you say otherwise. For a page where a person waits, make it shorter:\n\n```\nclient = anthropic.Anthropic(timeout=60, max_retries=2)\n```\n\nThe most important question is this: **what happens to the work if the model does not answer?** The message of the customer is not lost. It stays in the table with the status `new`, and the next round comes back to it. That is what you built in week 20, and the model is one step in it.'),
      `import anthropic

client = anthropic.Anthropic(timeout=60, max_retries=2)

class TryLater(Exception):
    """Nothing is wrong with the message: leave it for the next round."""

def ask(question, model="claude-opus-5-6"):
    try:
        return client.messages.create(
            model=model,
            max_tokens=2000,
            messages=[{"role": "user", "content": question}],
        )
    except anthropic.AuthenticationError:
        raise SystemExit("the key was refused: check ANTHROPIC_API_KEY in .env")
    except anthropic.BadRequestError:
        raise                                       # a mistake in our code: show all of it
    except (anthropic.RateLimitError, anthropic.APIConnectionError) as error:
        raise TryLater(type(error).__name__) from error
    except anthropic.APIStatusError as error:       # 500, 529 (too busy), ...
        raise TryLater(f"status {error.status_code}") from error`,
      B('`except Exception: return ""`. المفتاح انتهى في الأول من الشهر، والبرنامج يحفظ ردوداً فارغة منذ أسبوعين.', '`except Exception: return ""`. The key ended on the first of the month, and the program has been saving empty replies for two weeks.')),
    L(B('باب واحد في برنامجك', 'One door in your program'),
      B('لا تنثر `client.messages.create` في عشرين مكاناً. اجعلها دالة واحدة أو صنفاً صغيراً، يمر منه كل شيء. وفيه مرة واحدة:\n\n- اسم النموذج، من الإعدادات. فتجربة نموذج آخر تغيير سطر.\n- فحص `stop_reason`.\n- سطر في السجل لكل طلب: لأي عمل، والرموز، والتكلفة، والوقت.\n- **حد للإنفاق في اليوم.** حلقة فيها خطأ تنادي النموذج ألف مرة في دقائق.\n\nومرر `client` متغيراً، فيختبر الاختبار كل ذلك ببديل.\n\n**ما يُسجل وما لا يُسجل:** الأرقام نعم. أما نص رسالة العميل فلا، إلا إن كنت تحتاج إليه حقاً، وفي مكان محمي.\n\n**والرد الذي يظهر وهو يُكتب:** لصفحة محادثة استعمل `stream`، فيرى الإنسان الكلمات أولاً بأول:\n\n```\nwith client.messages.stream(model=MODEL, max_tokens=2000, messages=messages) as stream:\n    for piece in stream.text_stream:\n        print(piece, end="", flush=True)\n    response = stream.get_final_message()\n```\n\nولعمل في الخلفية لا فائدة منه.',
        'Do not spread `client.messages.create` over twenty places. Make it one function, or a small class, that everything goes through. In it, once:\n\n- The name of the model, from the settings. So trying another model is a change of one line.\n- The check of `stop_reason`.\n- A line in the log for each request: for which job, the tokens, the cost and the time.\n- **A limit for a day of spending.** A loop with a mistake in it calls the model a thousand times within minutes.\n\nHand over the `client` as a parameter, so that a test checks all of that with a stand-in.\n\n**What goes into the log, and what does not:** the numbers do. The text of the customer does not, unless you really need it, and then in a protected place.\n\n**A reply that shows while it is written:** for a chat page use `stream`, so that the person sees the words as they come:\n\n```\nwith client.messages.stream(model=MODEL, max_tokens=2000, messages=messages) as stream:\n    for piece in stream.text_stream:\n        print(piece, end="", flush=True)\n    response = stream.get_final_message()\n```\n\nFor work in the background it brings nothing.'),
      `from decimal import Decimal
` + fake + client + `
class OverBudget(Exception):
    pass

class Assistant:
    def __init__(self, client, model, prices, day_limit):
        self.client, self.model, self.prices = client, model, prices
        self.day_limit, self.spent, self.log = day_limit, Decimal(0), []

    def ask(self, job, question, system="", max_tokens=2000):
        if self.spent >= self.day_limit:
            raise OverBudget(f"{self.spent} dollars today: stopped before the request")
        response = self.client.messages.create(
            model=self.model, max_tokens=max_tokens, system=system,
            messages=[{"role": "user", "content": question}])
        used = response.usage                         # paid for, even if we cannot use the text
        price = (used.input_tokens * self.prices[0] + used.output_tokens * self.prices[1]) / 1_000_000
        self.spent += price
        self.log.append((job, used.input_tokens, used.output_tokens, response.stop_reason))
        if response.stop_reason != "end_turn":
            return None
        return "".join(block.text for block in response.content if block.type == "text")

client = FakeClient(reply("shipping", used=(700, 40)), reply("We are so", stop="max_tokens", used=(900, 2000)), reply("never sent"))
assistant = Assistant(client, "claude-opus-5-6", (Decimal(4), Decimal(20)), day_limit=Decimal("0.04"))
print(assistant.ask("sort", "Where is my parcel?"))
print(assistant.ask("draft", "Write a reply."))
print("spent:", assistant.spent, "dollars")
try:
    assistant.ask("sort", "Hello?")
except OverBudget as stop:
    print(stop)
print(assistant.log, "| requests sent:", len(client.asked))`,
      B('الحد يُفحص بعد الطلب لا قبله، أو يُحسب ما نجح فقط. والطلب المقطوع مدفوع أيضاً.', 'The limit is checked after the request and not before it, or only what went well is counted. A reply that was cut is paid for too.'), { run: 1 })
  ],
  practice: [
    P('ثبّت Ollama، وشغّل `ollama pull qwen2.5:3b`، ثم المثال الأول بالطريق المجاني. أو أنشئ مفتاحاً في حسابك واستعمل Claude.', 'Install Ollama, run `ollama pull qwen2.5:3b`, and then the first example in the free way. Or make a key in your account, and use Claude.', 'جملة، ثم `end_turn` ورقمان.', 'A sentence, then `end_turn` and two numbers.'),
    P('اجعل `max_tokens=5` واسأل سؤالاً طويلاً.', 'Set `max_tokens=5`, and ask a long question.', '`max_tokens` ونص مقطوع، وبلا أي خطأ.', '`max_tokens` and a text that is cut, without any error.'),
    P('اسأله عن حالة طلب في متجرك.', 'Ask it for the status of an order in your shop.', 'يقول إنه لا يعرف، أو يخترع جواباً. والثاني هو ما نخافه.', 'It says that it does not know, or makes up an answer. The second is what we fear.'),
    P('اسأل السؤال نفسه خمس مرات.', 'Ask the same question five times.', 'صياغات مختلفة. فلا تقارن نص الرد بـ `==`.', 'Different wordings. So do not compare the text of a reply with `==`.'),
    P('أرسل الجملة نفسها بالعربية ثم بالإنجليزية، وقارن `input_tokens`. مع Ollama أعد كل واحدة في برنامج جديد، فهو قد لا يعدّ ما قرأه من قبل.', 'Send the same sentence in Arabic and then in English, and compare the `input_tokens`. With Ollama, run each one in a new program, because it may not count what it read before.', 'العربية أكثر في الغالب.', 'Arabic is more, most of the time.'),
    P('ضع مفتاحاً خاطئاً في `.env`، أو أغلق Ollama، وشغّل مثال الأخطاء.', 'Put a wrong key into `.env`, or close Ollama, and run the example with the errors.', 'رسالة تقول ماذا تفعل، لا صفحة من الأسطر الحمراء.', 'A message that says what to do, and not a page of red lines.')
  ],
  drills: [
    D(B('اكتب `text_of(response)`: نص كل القطع التي نوعها `text` متصلاً، بلا مسافات في الطرفين. وقد تسبقها قطعة `thinking` لا `text` لها، وقد تكون القائمة فارغة فتعيد `""`.', 'Write `text_of(response)`: the text of all blocks of the type `text`, joined, without spaces at the ends. A `thinking` block without a `text` can come before them, and an empty list gives `""`.'),
      'def text_of(response):\n    return response.content[0].text\n',
      { test: 'from types import SimpleNamespace as Obj\nt = lambda s: Obj(type="text", text=s)\nthink = Obj(type="thinking", thinking="hm")\nassert text_of(Obj(content=[t("Riyadh. ")])) == "Riyadh."\nassert text_of(Obj(content=[think, t("Yes")])) == "Yes"\nassert text_of(Obj(content=[t(" one "), Obj(type="tool_use", name="x"), t("two")])) == "one two"\nassert text_of(Obj(content=[])) == "" and text_of(Obj(content=[think])) == ""' },
      [B('مولّد فيه `if block.type == "text"` داخل `"".join(...)`.', 'A generator with `if block.type == "text"` inside a `"".join(...)`.'), B('`.strip()` مرة واحدة في النهاية، لا لكل قطعة.', '`.strip()` once at the end, and not for each block.')],
      'def text_of(response):\n    return "".join(block.text for block in response.content if block.type == "text").strip()\n'),
    D(B('اكتب `month_cost(model, usages, per_month)`: `usages` قائمة أزواج `(in, out)` من تجربة، فاحسب متوسط تكلفة الطلب، واضربه في `per_month`، وأعد الريالات `Decimal` مقربة إلى هللتين (الدولار 3.75). ونموذج غير معروف يرفع `KeyError`، وقائمة فارغة `ValueError`.', 'Write `month_cost(model, usages, per_month)`: `usages` is a list of pairs `(in, out)` from a trial. Work out the average cost of a request, multiply it by `per_month`, and return riyals as a `Decimal`, rounded to two places (a dollar is 3.75). An unknown model raises a `KeyError`, and an empty list a `ValueError`.'),
      'from decimal import Decimal, ROUND_HALF_UP\n\nPRICES = {"claude-opus-5-6": ("4", "20"), "claude-haiku-5-5": ("0.10", "0.50")}   # dollars for a million: in, out\n\n\ndef month_cost(model, usages, per_month):\n    ...\n',
      { test: 'from decimal import Decimal as _D\nassert month_cost("claude-opus-5-6", [(1000, 100), (3000, 300)], 1000) == _D("45.00"), month_cost("claude-opus-5-6", [(1000, 100), (3000, 300)], 1000)\nassert month_cost("claude-haiku-5-5", [(700, 150)], 6000) == _D("3.26"), month_cost("claude-haiku-5-5", [(700, 150)], 6000)\nassert isinstance(month_cost("claude-haiku-5-5", [(1, 1)], 1), _D)\nfor args, kind in ((("other", [(1, 1)], 1), KeyError), (("claude-opus-5-6", [], 1), ValueError)):\n    try:\n        month_cost(*args)\n        ok = False\n    except kind:\n        ok = True\n    assert ok, kind' },
      [B('اجمع تكلفة كل الأزواج أولاً، ثم اقسم على عددها.', 'Add up the cost of all of the pairs first, and then divide by how many there are.'), B('اضرب في `per_month` و`Decimal("3.75")` قبل التقريب، وقرّب مرة واحدة.', 'Multiply by `per_month` and `Decimal("3.75")` before you round, and round once.')],
      'from decimal import Decimal, ROUND_HALF_UP\n\nPRICES = {"claude-opus-5-6": ("4", "20"), "claude-haiku-5-5": ("0.10", "0.50")}   # dollars for a million: in, out\n\n\ndef month_cost(model, usages, per_month):\n    price_in, price_out = (Decimal(price) for price in PRICES[model])\n    if not usages:\n        raise ValueError("no trial to calculate from")\n    total = sum(tokens_in * price_in + tokens_out * price_out for tokens_in, tokens_out in usages) / 1_000_000\n    return (total / len(usages) * per_month * Decimal("3.75")).quantize(Decimal("0.01"), ROUND_HALF_UP)\n'),
    D(B('اكتب `decide(response)` التي تقول للبرنامج ما يفعل: `("use", النص)` عند `end_turn` ومعه نص، و`("longer", None)` عند `max_tokens`، و`("staff", السبب)` لكل ما عداهما، ومنه `end_turn` بلا نص وسببه `"empty"`.', 'Write `decide(response)`, which tells the program what to do: `("use", the text)` for an `end_turn` with a text, `("longer", None)` for `max_tokens`, and `("staff", the reason)` for all else, with `"empty"` as the reason for an `end_turn` without a text.'),
      'def decide(response):\n    text = "".join(block.text for block in response.content if block.type == "text").strip()\n    return ("use", text)\n',
      { test: 'from types import SimpleNamespace as Obj\nr = lambda stop, *texts: Obj(stop_reason=stop, content=[Obj(type="text", text=t) for t in texts])\nassert decide(r("end_turn", "Yes")) == ("use", "Yes")\nassert decide(r("max_tokens", "Dear cust")) == ("longer", None)\nassert decide(r("refusal")) == ("staff", "refusal")\nassert decide(r("refusal", "I started")) == ("staff", "refusal")\nassert decide(r("end_turn")) == ("staff", "empty") and decide(r("end_turn", "  ")) == ("staff", "empty")\nassert decide(r("a_new_reason", "text")) == ("staff", "a_new_reason"), "a value that you do not know is not a success"' },
      [B('ابدأ بـ `max_tokens`، ثم كل ما ليس `end_turn`، ثم النص الفارغ.', 'Start with `max_tokens`, then all that is not `end_turn`, and then the empty text.'), B('قد تأتي قيم جديدة في المستقبل. فالقبول لقيمة واحدة، لا الرفض لقائمة.', 'New values can come in the future. So accept one value, and do not refuse a list of them.')],
      'def decide(response):\n    if response.stop_reason == "max_tokens":\n        return ("longer", None)\n    if response.stop_reason != "end_turn":\n        return ("staff", response.stop_reason)\n    text = "".join(block.text for block in response.content if block.type == "text").strip()\n    return ("use", text) if text else ("staff", "empty")\n'),
    D(B('اكتب `ask(client, question, *, model, system=None, max_tokens=2000)`: تنادي `client.messages.create` مرة واحدة برسالة مستخدم واحدة، وتعيد الرد. و`system` لا يُرسل أصلاً إن كان `None`. وسؤال فارغ يرفع `ValueError` قبل أي نداء.', 'Write `ask(client, question, *, model, system=None, max_tokens=2000)`: it calls `client.messages.create` once, with one user message, and returns the reply. `system` is not sent at all if it is `None`. An empty question raises a `ValueError` before any call.'),
      'def ask(client, question, *, model, system=None, max_tokens=2000):\n    ...\n',
      { test: 'class _Client:\n    def __init__(self):\n        self.asked, self.messages = [], self\n    def create(self, **request):\n        self.asked.append(request)\n        return "the reply"\nc = _Client()\nassert ask(c, "Hi", model="m") == "the reply"\nassert c.asked == [{"model": "m", "max_tokens": 2000, "messages": [{"role": "user", "content": "Hi"}]}], c.asked\nask(c, "Hi", model="m", system="Be short.", max_tokens=50)\nassert c.asked[1]["system"] == "Be short." and c.asked[1]["max_tokens"] == 50\nfor bad in ("", "  \\n"):\n    try:\n        ask(c, bad, model="m")\n        ok = False\n    except ValueError:\n        ok = True\n    assert ok and len(c.asked) == 2, "an empty question must not be paid for"' },
      [B('ابن قاموس `request`، وأضف `system` بشرط، ثم `create(**request)`.', 'Build a dictionary `request`, add `system` under a condition, and then `create(**request)`.'), B('`if not question.strip(): raise ValueError(...)` في البداية.', '`if not question.strip(): raise ValueError(...)` at the start.')],
      'def ask(client, question, *, model, system=None, max_tokens=2000):\n    if not question.strip():\n        raise ValueError("the question is empty")\n    request = {"model": model, "max_tokens": max_tokens, "messages": [{"role": "user", "content": question}]}\n    if system is not None:\n        request["system"] = system\n    return client.messages.create(**request)\n'),
    D(B('اكتب `work_through(messages, ask)`: `messages` قائمة قواميس فيها `id` و`text` و`status`. لكل رسالة حالتها `"new"` نادِ `ask(text)`، وضع الناتج في `answer` والحالة `"done"`. `TryLater` توقف الجولة وتبقى الرسالة والبقية `"new"`، و`NoAnswer` تجعل حالتها `"staff"` وتكمل. أعد عدد المنجز.', 'Write `work_through(messages, ask)`: `messages` is a list of dictionaries with an `id`, a `text` and a `status`. For each one with the status `"new"` call `ask(text)`, put the result into `answer` and set the status to `"done"`. A `TryLater` ends the round, and that message and the rest stay `"new"`. A `NoAnswer` sets the status to `"staff"`, and the work goes on. Return how many are done.'),
      'class TryLater(Exception):\n    """The service is busy or away."""\n\n\nclass NoAnswer(Exception):\n    """It answered, but we cannot use it."""\n\n\ndef work_through(messages, ask):\n    for message in messages:\n        message["answer"] = ask(message["text"])\n        message["status"] = "done"\n    return len(messages)\n',
      { test: 'def _run(answers, statuses):\n    asked = []\n    def ask(text):\n        asked.append(text)\n        a = answers[text]\n        if isinstance(a, Exception):\n            raise a\n        return a\n    ms = [{"id": i, "text": t, "status": s} for i, (t, s) in enumerate(statuses)]\n    return work_through(ms, ask), ms, asked\nn, ms, asked = _run({"a": "A", "b": "B"}, [("a", "new"), ("old", "done"), ("b", "new")])\nassert n == 2 and asked == ["a", "b"] and ms[0]["answer"] == "A" and "answer" not in ms[1], (n, asked, ms)\nn, ms, asked = _run({"a": NoAnswer("refusal"), "b": "B"}, [("a", "new"), ("b", "new")])\nassert n == 1 and [m["status"] for m in ms] == ["staff", "done"] and "answer" not in ms[0], ms\nn, ms, asked = _run({"a": "A", "b": TryLater("busy"), "c": "C"}, [("a", "new"), ("b", "new"), ("c", "new")])\nassert n == 1 and [m["status"] for m in ms] == ["done", "new", "new"] and asked == ["a", "b"], (ms, asked)\ntry:\n    _run({"a": KeyError("a mistake in our code")}, [("a", "new")])\n    ok = False\nexcept KeyError:\n    ok = True\nassert ok, "a mistake in the code must not be hidden"' },
      [B('`continue` لما ليس جديداً، و`break` عند `TryLater`.', '`continue` for what is not new, and `break` at a `TryLater`.'), B('لا `except Exception`: خطأ في كودك يجب أن يظهر.', 'No `except Exception`: a mistake in your code has to show.')],
      'class TryLater(Exception):\n    """The service is busy or away."""\n\n\nclass NoAnswer(Exception):\n    """It answered, but we cannot use it."""\n\n\ndef work_through(messages, ask):\n    done = 0\n    for message in messages:\n        if message["status"] != "new":\n            continue\n        try:\n            answer = ask(message["text"])\n        except TryLater:\n            break\n        except NoAnswer:\n            message["status"] = "staff"\n            continue\n        message["answer"] = answer\n        message["status"] = "done"\n        done += 1\n    return done\n')
  ],
  code: [
    C(B('الرد يظهر وهو يُكتب', 'The reply shows while it is written'), `import anthropic

client = anthropic.Anthropic()        # or base_url="http://localhost:11434", api_key="ollama"

with client.messages.stream(
    model="claude-opus-5-6",
    max_tokens=2000,
    messages=[{"role": "user", "content": "Write three short tips for packing glass."}],
) as stream:
    for piece in stream.text_stream:
        print(piece, end="", flush=True)
    response = stream.get_final_message()

print("\\n--", response.stop_reason, response.usage.output_tokens, "tokens out")`, {}),
    C(B('بديل للاختبارات: ردود جاهزة، ويتذكر كل طلب', 'A stand-in for tests: ready replies, and it remembers each request'), fake + client + `
def summary(client, text):
    response = client.messages.create(
        model="claude-opus-5-6", max_tokens=2000,
        system="Summarise the message in one sentence.",
        messages=[{"role": "user", "content": text}])
    return response.content[-1].text if response.stop_reason == "end_turn" else None

client = FakeClient(reply("The parcel is late.", thinking=True), reply("The par", stop="max_tokens"))
assert summary(client, "I have waited for ten days...") == "The parcel is late."
assert summary(client, "Another one") is None
assert client.asked[0]["messages"][0]["content"].startswith("I have waited")
print("2 replies checked, 0 riyals paid")`)
  ],
  words: [
    W('language model', 'نموذج لغوي', 'a program that writes the likely continuation of a text', 'The language model sorts our mail.'),
    W('to phrase', 'يصوغ (سؤالاً)', 'to say something in chosen words', 'Phrase the question clearly.'),
    W('token usage', 'عدد الرموز المستهلكة', 'how many pieces of words a request took', 'The token usage is in the reply.'),
    W('to be cut off', 'ينقطع قبل نهايته', 'to end before the end', 'The reply was cut off in the middle.'),
    W('refusal', 'رفض', 'an answer that says no', 'A refusal goes to our staff.'),
    W('spending limit', 'حد الإنفاق', 'the most money that may be used', 'We set a spending limit for each day.')
  ],
  read: [
    R('Claude: Get started', 'https://platform.claude.com/docs/en/get-started', 'اختر Python، ونفّذ الخطوات مع الصفحة.', 'Choose Python, and follow the steps with the page.'),
    R('Ollama: Anthropic compatibility', 'https://docs.ollama.com/api/anthropic-compatibility', 'المثال الأول، ثم قائمة ما لا يدعمه.', 'The first example, and then the list of what it does not support.')
  ],
  challenge: B('خذ عشرين رسالة حقيقية من عملاء، واحذف منها الأسماء والأرقام، واطلب من النموذج تلخيص كل واحدة في سطر. كم سطراً تقبل إرساله كما هو؟ واحسب تكلفة شهر.',
    'Take twenty real messages from customers, remove the names and numbers, and let the model make one line of each. How many of the lines would you send as they are? Then work out the cost of a month.'),
  quiz: [
    Q(B('لماذا ينكسر `response.content[0].text` أحياناً؟', 'Why does `response.content[0].text` break at times?'), [B('القطعة الأولى قد تكون `thinking` بلا نص', 'The first block can be a `thinking` one'), B('الرد نص عادي لا قائمة فيه', 'The reply is a plain text, and has no list in it'), B('العد يبدأ من 1 في هذه المكتبة', 'Counting starts at 1 in this library'), B('المفتاح انتهت صلاحيته في الليل', 'The key ran out during the night')], B('أو تكون القائمة فارغة عند الرفض. خذ القطع التي نوعها `text`.', 'Or the list is empty, after a refusal. Take the blocks of the type `text`.')),
    Q(B('جاء الرد بـ `stop_reason` قيمته `max_tokens`. ما الصحيح؟', 'The reply has the `stop_reason` `max_tokens`. What is right?'), [B('النص مقطوع، ولا خطأ ارتفع', 'The text is cut, and no error went up'), B('المكتبة رفعت خطأً وحدها', 'The library raised an error by itself'), B('النص كامل وطويل', 'The text is complete, and long'), B('الطلب لم يُحسب عليك', 'You do not pay for the request')], B('رمزه 200 ومدفوع. وإن لم تفحصه وصل نصف الجملة إلى العميل.', 'It comes with a 200, and is paid for. If you do not check, half a sentence reaches the customer.')),
    Q(B('أي سؤال تتركه لبايثون لا للنموذج؟', 'Which question do you leave to Python, and not to the model?'), [B('ما مجموع هذه الفواتير؟', 'What is the sum of these invoices?'), B('هل هذه الرسالة شكوى؟', 'Is this message a complaint?'), B('ما ملخص هذه المحادثة؟', 'What is this conversation about, in short?'), B('كيف نقول هذا بلطف؟', 'How do we say this kindly?')], B('نموذج صغير أخطأ في ضرب رقمين أمامنا. الحساب والبحث في البيانات للكود.', 'A small model got a multiplication of two numbers wrong before our eyes. Calculating and looking up data are for the code.')),
    Q(B('المكتبة رفعت `RateLimitError`. ماذا تفعل؟', 'The library raised a `RateLimitError`. What do you do?'), [B('تترك العمل للجولة القادمة', 'Leave the work for the next round'), B('تعيد فوراً في حلقة لا تنتهي', 'Try again at once, in a loop without an end'), B('تحفظ رداً فارغاً وتكمل', 'Save an empty reply, and go on'), B('تطلب مفتاحاً جديداً من الشركة', 'Ask the company for a new key')], B('المكتبة أعادت مرتين قبل أن تخبرك. الرسالة سليمة، فتبقى `new`.', 'The library tried twice more before it told you. Nothing is wrong with the message, so it stays `new`.')),
    Q(B('التفكير الذي لا تراه في الرد، هل تدفع ثمنه؟', 'Do you pay for the thinking that you do not see in the reply?'), [B('نعم، بسعر الخارج', 'Yes, at the price of the output'), B('نعم، بسعر الداخل', 'Yes, at the price of the input'), B('لا، فهو لا يظهر لك', 'No, because it is not shown to you'), B('مرة واحدة في الشهر', 'Once a month')], B('ويُحسب من `max_tokens` أيضاً. ولتقليله في المهام السهلة: `effort` منخفض.', 'It counts towards `max_tokens` too. For easy jobs, a low `effort` makes it less.')),
    Q(B('أين يُفحص حد الإنفاق اليومي؟', 'Where do you check the spending limit of the day?'), [B('قبل كل طلب', 'Before each request'), B('بعد كل طلب ناجح', 'After each request that went well'), B('في نهاية اليوم', 'At the end of the day'), B('حين تصل الفاتورة', 'When the bill arrives')], B('الهدف منع الطلب، لا وصفه. واحسب المقطوع والمرفوض أيضاً.', 'The aim is to stop the request, and not to describe it. Count the ones that were cut or refused too.')),
    T(B('السعر 4 دولارات لمليون رمز داخل و20 لمليون خارج. كم دولاراً يكلف مليون رمز داخل ومئة ألف خارج؟', 'The price is 4 dollars for a million tokens in, and 20 for a million out. How many dollars do a million in and a hundred thousand out cost?'), ['6', '6.0', '6.00', '$6', '6 dollars'], B('4 دولارات للداخل، وعُشر العشرين للخارج وهو دولاران.', '4 dollars for the input, and a tenth of 20 for the output, which is 2.')),
    T(B('ما قيمة `stop_reason` حين ينتهي الرد طبيعياً؟', 'What is the value of `stop_reason` when the reply came to its normal end?'), ['end_turn', '`end_turn`', '"end_turn"'], B('اقبل هذه القيمة وحدها، وعامل كل ما عداها كحالة خاصة.', 'Accept this value alone, and treat all of the others as a special case.')),
    O(B('رتّب ما تفعله الدالة التي تنادي النموذج.', 'Put in order what the function that calls the model does.'), [B('تفحص حد الإنفاق', 'Check the spending limit'), B('ترسل الطلب', 'Send the request'), B('تسجل الرموز والتكلفة', 'Write down the tokens and the cost'), B('تفحص سبب التوقف', 'Check the stop reason'), B('تجمع قطع النص', 'Join the text blocks'), B('تعيد النص', 'Return the text')], B('التسجيل قبل الفحص، فالمقطوع والمرفوض مدفوعان أيضاً.', 'Writing down comes before the check, because a reply that was cut or refused is paid for too.'))
  ]
};
