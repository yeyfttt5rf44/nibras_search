
(() => {
"use strict";

const STORAGE_KEY = "nibras-saved-v1";

// ═══════════════════════════════════════════════════════
// كتالوج مصادر البحث (17 مصدراً)
// ═══════════════════════════════════════════════════════
const ENGINES = [
{ id:"youtube", name:"YouTube", hint:"دروس ومراجعات ومشاريع تصميم", color:"#ff0033", short:"YT", group:"فيديو", home:"https://www.youtube.com",
search:(q)=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`}, { id:"tiktok", name:"TikTok", hint:"مقاطع قصيرة وأفكار سريعة", color:"#fe2c55", short:"TT", group:"فيديو", home:"https://www.tiktok.com", search:(q)=>`https://www.tiktok.com/search?q=${encodeURIComponent(q)}`},
{ id:"pinterest", name:"Pinterest", hint:"لوحات إلهام ومزاج بصري", color:"#e60023", short:"P", group:"إلهام بصري", home:"https://www.pinterest.com",
search:(q)=>`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(q)}`}, { id:"behance", name:"Behance", hint:"مشاريع مصممين محترفة", color:"#1769ff", short:"Bē", group:"إلهام بصري", home:"https://www.behance.net", search:(q)=>`https://www.behance.net/search/projects?search=${encodeURIComponent(q)}`},
{ id:"dribbble", name:"Dribbble", hint:"لقطات وأعمال مصغّرة", color:"#ea4c89", short:"Dr", group:"إلهام بصري", home:"https://dribbble.com",
search:(q)=>`https://dribbble.com/search/${encodeURIComponent(q.replace(/\s+/g,"-"))}`}, { id:"artstation", name:"ArtStation", hint:"فن رقمي وثريدي", color:"#13aff0", short:"AS", group:"إلهام بصري", home:"https://www.artstation.com", search:(q)=>`https://www.artstation.com/search?query=${encodeURIComponent(q)}`},
{ id:"deviantart", name:"DeviantArt", hint:"مجتمع فني واسع", color:"#05cc47", short:"DA", group:"إلهام بصري", home:"https://www.deviantart.com",
search:(q)=>`https://www.deviantart.com/search?q=${encodeURIComponent(q)}`}, { id:"unsplash", name:"Unsplash", hint:"صور مجانية عالية الجودة", color:"#111111", short:"U", group:"صور", home:"https://unsplash.com", search:(q)=>`https://unsplash.com/s/photos/${encodeURIComponent(q.replace(/\s+/g,"-"))}`},
{ id:"pexels", name:"Pexels", hint:"صور وفيديو مجانية", color:"#05a081", short:"Px", group:"صور", home:"https://www.pexels.com",
search:(q)=>`https://www.pexels.com/search/${encodeURIComponent(q)}/`}, { id:"freepik", name:"Freepik", hint:"فيكتور وأصول تصميم", color:"#1273eb", short:"F", group:"صور", home:"https://www.freepik.com", search:(q)=>`https://www.freepik.com/search?query=${encodeURIComponent(q)}`},
{ id:"fonts", name:"Google Fonts", hint:"خطوط عربية ولاتينية", color:"#4285f4", short:"Aa", group:"خطوط", home:"https://fonts.google.com",
search:(q)=>`https://fonts.google.com/?query=${encodeURIComponent(q)}`}, { id:"instagram", name:"Instagram", hint:"حسابات ووسوم بصرية", color:"#e1306c", short:"IG", group:"تواصل", home:"https://www.instagram.com", search:(q)=>`https://www.instagram.com/explore/tags/${encodeURIComponent(q.replace(/\s+/g,""))}/`},
{ id:"x", name:"X (تويتر)", hint:"نقاشات ومصادر سريعة", color:"#0f1419", short:"X", group:"تواصل", home:"https://x.com",
search:(q)=>`https://x.com/search?q=${encodeURIComponent(q)}&f=top`}, { id:"facebook", name:"Facebook", hint:"مجموعات وصفحات تصميم", color:"#1877f2", short:"f", group:"تواصل", home:"https://www.facebook.com", search:(q)=>`https://www.facebook.com/search/top?q=${encodeURIComponent(q)}`},
{ id:"reddit", name:"Reddit", hint:"نقاشات وتوصيات", color:"#ff4500", short:"r", group:"تواصل", home:"https://www.reddit.com",
search:(q)=>`https://www.reddit.com/search/?q=${encodeURIComponent(q)}`}, { id:"linkedin", name:"LinkedIn", hint:"مصممون ووظائف", color:"#0a66c2", short:"in", group:"تواصل", home:"https://www.linkedin.com", search:(q)=>`https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(q)}`},
{ id:"google", name:"بحث الويب", hint:"نتائج عامة عبر محرك بحث جوجل", color:"#4285f4", short:"G", group:"ويب", home:"https://www.google.com",
search:(q)=>`https://www.google.com/search?q=${encodeURIComponent(q)}`},
 ];

const GROUPS = ["فيديو","إلهام بصري","صور","خطوط","تواصل","ويب"];
const FILTERS = ["الكل", ...GROUPS];

// ═══════════════════════════════════════════════════════
// فئات أدوات الذكاء الاصطناعي
// ═══════════════════════════════════════════════════════
const AI_CATS = [
{ id:"chat", short:"محادثة وبحث", full:"المحادثة والبحث والكتابة", color:"#8b7cff" },
{ id:"design", short:"تصميم وجرافيك", full:"التصميم والجرافيك والعروض", color:"#ff6b9d" },
{ id:"image", short:"صور", full:"توليد الصور وتحريرها", color:"#ffa94d" },
{ id:"video", short:"فيديو", full:"إنشاء الفيديو وتحريره", color:"#e599f7" },
{ id:"code", short:"برمجة", full:"البرمجة وبناء التطبيقات", color:"#4dd4ac" },
{ id:"automation", short:"أتمتة", full:"الأتمتة والوكلاء وسير العمل", color:"#74c0fc" },
{ id:"audio", short:"صوت", full:"الصوت والموسيقى والتفريغ", color:"#ffd43b" },
 ];

// ═══════════════════════════════════════════════════════
// بيانات الـ 300 أداة
// [الاسم, الرابط, الاستخدام, الإتاحة, الفئة]
// ═══════════════════════════════════════════════════════
const AI_TOOLS = [
// ─── المحادثة والبحث والكتابة (41) ───
["ChatGPT","https://chatgpt.com","ويب","مجاني محدود","chat"],
["Google Gemini","https://gemini.google.com","ويب","مجاني محدود","chat"],
["Microsoft Copilot","https://copilot.microsoft.com","ويب","مجاني","chat"],
["Perplexity","https://www.perplexity.ai","ويب","مجاني محدود","chat"],
["Claude","https://claude.ai","ويب","مجاني محدود","chat"],
["Grok","https://grok.com","ويب","مجاني محدود","chat"],
["Duck.ai","https://duck.ai","ويب دون حساب غالباً","مجاني","chat"],
["HuggingChat","https://huggingface.co/chat","ويب","مجاني","chat"],
["Poe","https://poe.com","ويب","مجاني محدود","chat"],
["You.com","https://you.com","ويب","مجاني محدود","chat"],
["Phind","https://www.phind.com","ويب","مجاني محدود","chat"],
["Pi","https://pi.ai","ويب","مجاني","chat"],
["NotebookLM","https://notebooklm.google.com","ويب","مجاني مع حساب","chat"],
["SciSpace","https://scispace.com","ويب","مجاني محدود","chat"],
["Elicit","https://elicit.com","ويب","مجاني محدود","chat"],
["Consensus","https://consensus.app","ويب","مجاني محدود","chat"],
["ResearchRabbit","https://www.researchrabbit.ai","ويب","مجاني","chat"],
["Semantic Scholar","https://www.semanticscholar.org","ويب","مجاني","chat"],
["Explainpaper","https://www.explainpaper.com","ويب","مجاني محدود","chat"],
["ChatPDF","https://www.chatpdf.com","ويب","مجاني محدود","chat"],
["Humata","https://www.humata.ai","ويب","مجاني محدود","chat"],
["AskYourPDF","https://askyourpdf.com","ويب","مجاني محدود","chat"],
["PDF.ai","https://pdf.ai","ويب","مجاني محدود","chat"],
["AnythingLLM","https://anythingllm.com","محلي/سطح مكتب","مفتوح المصدر","chat"],
["Open WebUI","https://openwebui.com","محلي/استضافة ذاتية","مفتوح المصدر","chat"],
["Jan","https://jan.ai","محلي/سطح مكتب","مفتوح المصدر","chat"],
["GPT4All","https://www.nomic.ai/gpt4all","محلي/سطح مكتب","مجاني","chat"],
["LM Studio","https://lmstudio.ai","محلي/سطح مكتب","مجاني للاستخدام الشخصي","chat"],
["Ollama","https://ollama.com","محلي/سطر أوامر","مجاني ومفتوح المصدر","chat"],
["Msty","https://msty.app","سطح مكتب","خطة مجانية","chat"],
["LobeChat","https://lobehub.com","محلي/استضافة ذاتية","مفتوح المصدر","chat"],
["LibreChat","https://www.librechat.ai","محلي/استضافة ذاتية","مفتوح المصدر","chat"],
["Chatbox","https://chatboxai.app","سطح مكتب","خطة مجانية","chat"],
["KoboldCpp","https://github.com/LostRuins/koboldcpp","محلي","مفتوح المصدر","chat"],
["Text Generation WebUI","https://github.com/oobabooga/text-generation-webui","محلي","مفتوح المصدر","chat"],
["SillyTavern","https://sillytavern.app","محلي","مفتوح المصدر","chat"],
["Open Assistant","https://open-assistant.io","ويب/مجتمع","مجاني","chat"],
["H2O.ai h2oGPT","https://github.com/h2oai/h2ogpt","محلي","مفتوح المصدر","chat"],
["Danswer (Onyx)","https://www.onyx.app","محلي/استضافة ذاتية","مفتوح المصدر","chat"],
["Perplexica","https://github.com/ItzCrazyKns/Perplexica","محلي","مفتوح المصدر","chat"],
["Mistral Le Chat","https://chat.mistral.ai","ويب","مجاني محدود","chat"],

// ─── التصميم والجرافيك والعروض (40) ───
["Canva","https://www.canva.com","ويب","مجاني محدود","design"],
["Adobe Express","https://www.adobe.com/express","ويب/تطبيق","مجاني محدود","design"],
["Microsoft Designer","https://designer.microsoft.com","ويب","مجاني محدود","design"],
["Kittl","https://www.kittl.com","ويب","مجاني محدود","design"],
["Designs.ai","https://designs.ai","ويب","تجربة/خطة محدودة","design"],
["Looka","https://looka.com","ويب","معاينة مجانية","design"],
["Uizard","https://uizard.io","ويب","مجاني محدود","design"],
["Galileo AI","https://www.usegalileo.ai","ويب","تحقق من الخطة","design"],
["Visily","https://www.visily.ai","ويب","مجاني محدود","design"],
["Figma AI","https://www.figma.com/ai","ويب/تطبيق","ميزات محدودة","design"],
["Penpot","https://penpot.app","ويب/محلي","مفتوح المصدر","design"],
["Piktochart","https://piktochart.com","ويب","مجاني محدود","design"],
["Beautiful.ai","https://www.beautiful.ai","ويب","تجربة محدودة","design"],
["Gamma","https://gamma.app","ويب","مجاني محدود","design"],
["Tome","https://tome.app","ويب","تحقق من الإتاحة","design"],
["Pitch","https://pitch.com","ويب","مجاني محدود","design"],
["Decktopus","https://www.decktopus.com","ويب","مجاني محدود","design"],
["Slidesgo AI","https://slidesgo.com/ai-presentations","ويب","مجاني محدود","design"],
["Presentations.AI","https://www.presentations.ai","ويب","مجاني محدود","design"],
["Prezi AI","https://prezi.com","ويب","خطة مجانية محدودة","design"],
["Photopea","https://www.photopea.com","متصفح دون تثبيت","مجاني بإعلانات","design"],
["Pixlr","https://pixlr.com","ويب","مجاني محدود","design"],
["Fotor","https://www.fotor.com","ويب","مجاني محدود","design"],
["BeFunky","https://www.befunky.com","ويب","مجاني محدود","design"],
["VistaCreate","https://create.vista.com","ويب","خطة مجانية","design"],
["Snappa","https://snappa.com","ويب","مجاني محدود","design"],
["Desygner","https://desygner.com","ويب/تطبيق","خطة مجانية","design"],
["VistaPrint Logomaker","https://www.vistaprint.com/logomaker","ويب","إنشاء مجاني","design"],
["Hatchful","https://www.shopify.com/tools/logo-maker","ويب","مجاني","design"],
["Brandmark","https://brandmark.io","ويب","معاينة مجانية","design"],
["Logo.com","https://logo.com","ويب","خطة مجانية محدودة","design"],
["Namecheap Logo Maker","https://www.namecheap.com/logo-maker","ويب","مجاني","design"],
["Inkscape","https://inkscape.org","سطح مكتب","مفتوح المصدر","design"],
["GIMP","https://www.gimp.org","سطح مكتب","مفتوح المصدر","design"],
["Krita","https://krita.org","سطح مكتب","مفتوح المصدر","design"],
["Blender","https://www.blender.org","سطح مكتب","مفتوح المصدر","design"],
["Scribus","https://www.scribus.net","سطح مكتب","مفتوح المصدر","design"],
["Gravit Designer (Corel Vector)","https://www.coreldraw.com/en/product/coreldraw/vector/","ويب/سطح مكتب","خطة/تجربة حسب المنطقة","design"],
["Lunacy","https://icons8.com/lunacy","سطح مكتب","مجاني","design"],
["Framer AI","https://www.framer.com/ai","ويب","خطة مجانية محدودة","design"],

// ─── توليد الصور وتحريرها (47) ───
["Adobe Firefly","https://firefly.adobe.com","ويب","مجاني برصيد محدود","image"],
["Ideogram","https://ideogram.ai","ويب","مجاني محدود","image"],
["Leonardo AI","https://leonardo.ai","ويب","مجاني برصيد يومي","image"],
["Playground AI","https://playground.com","ويب","خطة مجانية محدودة","image"],
["Microsoft Designer Image Creator","https://designer.microsoft.com/image-creator","ويب","مجاني محدود","image"],
["Bing Image Creator","https://www.bing.com/images/create","ويب","مجاني محدود","image"],
["Craiyon","https://www.craiyon.com","ويب","مجاني محدود","image"],
["Perchance AI Image Generator","https://perchance.org/ai-text-to-image-generator","ويب","مجاني","image"],
["Mage.space","https://www.mage.space","ويب","مجاني محدود","image"],
["SeaArt AI","https://www.seaart.ai","ويب","مجاني محدود","image"],
["Tensor.Art","https://tensor.art","ويب","مجاني محدود","image"],
["Civitai","https://civitai.com","ويب/محلي","مجاني مع قيود","image"],
["NightCafe","https://nightcafe.studio","ويب","رصيد مجاني محدود","image"],
["Artbreeder","https://www.artbreeder.com","ويب","مجاني محدود","image"],
["Lexica","https://lexica.art","ويب","بحث مجاني/توليد محدود","image"],
["Krea AI","https://www.krea.ai","ويب","مجاني محدود","image"],
["Recraft","https://www.recraft.ai","ويب","مجاني محدود","image"],
["OpenArt","https://openart.ai","ويب","مجاني محدود","image"],
["PixAI","https://pixai.art","ويب","مجاني محدود","image"],
["SeaArt","https://www.seaart.ai","ويب","مجاني محدود","image"],
["Dream by WOMBO","https://dream.ai","ويب/تطبيق","مجاني محدود","image"],
["DeepAI Image Generator","https://deepai.org/machine-learning-model/text2img","ويب","مجاني محدود","image"],
["Hotpot AI","https://hotpot.ai","ويب","مجاني محدود","image"],
["Artguru","https://www.artguru.ai","ويب","مجاني محدود","image"],
["Raphael AI","https://raphael.app","ويب","مجاني محدود","image"],
["PicLumen","https://www.piclumen.com","ويب","مجاني محدود","image"],
["Imagine.art","https://www.imagine.art","ويب","مجاني محدود","image"],
["getimg.ai","https://getimg.ai","ويب","مجاني محدود","image"],
["Freepik AI Image Generator","https://www.freepik.com/ai/image-generator","ويب","مجاني محدود","image"],
["Picsart AI","https://picsart.com/ai-image-generator","ويب/تطبيق","مجاني محدود","image"],
["Remove.bg","https://www.remove.bg","ويب","مجاني للمعاينة/دقة محدودة","image"],
["Clipdrop","https://clipdrop.co","ويب","مجاني محدود","image"],
["Cleanup.pictures","https://cleanup.pictures","ويب","مجاني بدقة محدودة","image"],
["Upscayl","https://upscayl.org","محلي/سطح مكتب","مجاني ومفتوح المصدر","image"],
["Real-ESRGAN","https://github.com/xinntao/Real-ESRGAN","محلي","مفتوح المصدر","image"],
["waifu2x","https://waifu2x.udp.jp","ويب","مجاني","image"],
["Let's Enhance","https://letsenhance.io","ويب","رصيد تجريبي","image"],
["Pixelcut","https://www.pixelcut.ai","ويب/تطبيق","مجاني محدود","image"],
["Photoroom","https://www.photoroom.com","ويب/تطبيق","مجاني محدود","image"],
["Stable Diffusion WebUI Forge","https://github.com/lllyasviel/stable-diffusion-webui-forge","محلي","مفتوح المصدر","image"],
["AUTOMATIC1111","https://github.com/AUTOMATIC1111/stable-diffusion-webui","محلي","مفتوح المصدر","image"],
["ComfyUI","https://www.comfy.org","محلي","مفتوح المصدر","image"],
["Fooocus","https://github.com/lllyasviel/Fooocus","محلي","مفتوح المصدر","image"],
["InvokeAI","https://invoke.ai","محلي","مفتوح المصدر","image"],
["Draw Things","https://drawthings.ai","محلي/تطبيق","مجاني","image"],
["DiffusionBee","https://diffusionbee.com","محلي/تطبيق","مجاني","image"],
["Krita AI Diffusion","https://github.com/Acly/krita-ai-diffusion","محلي","مفتوح المصدر","image"],

// ─── إنشاء الفيديو وتحريره (43) ───
["Runway","https://runwayml.com","ويب","رصيد مجاني محدود","video"],
["Pika","https://pika.art","ويب","مجاني محدود","video"],
["Luma Dream Machine","https://lumalabs.ai/dream-machine","ويب","مجاني محدود","video"],
["Kling AI","https://klingai.com","ويب","مجاني محدود","video"],
["Hailuo AI","https://hailuoai.video","ويب","مجاني محدود","video"],
["PixVerse","https://pixverse.ai","ويب","مجاني محدود","video"],
["Vidu","https://www.vidu.com","ويب","مجاني محدود","video"],
["Haiper","https://haiper.ai","ويب","مجاني محدود","video"],
["InVideo AI","https://invideo.io/ai","ويب","مجاني بعلامة مائية/قيود","video"],
["VEED AI","https://www.veed.io/tools/ai","ويب","مجاني محدود","video"],
["Kapwing AI","https://www.kapwing.com/ai","ويب","مجاني محدود","video"],
["Canva Video AI","https://www.canva.com/video-editor","ويب","مجاني محدود","video"],
["Adobe Express Video","https://www.adobe.com/express/create/video","ويب","مجاني محدود","video"],
["Descript","https://www.descript.com","سطح مكتب/ويب","مجاني محدود","video"],
["CapCut","https://www.capcut.com","ويب/تطبيق","ميزات مجانية","video"],
["OpusClip","https://www.opus.pro","ويب","مجاني محدود","video"],
["Wisecut","https://www.wisecut.video","ويب","تجربة/خطة محدودة","video"],
["Vizard.ai","https://vizard.ai","ويب","مجاني محدود","video"],
["Riverside Magic Clips","https://riverside.fm","ويب","مجاني محدود","video"],
["HeyGen","https://www.heygen.com","ويب","مجاني محدود","video"],
["Synthesia","https://www.synthesia.io","ويب","عرض/تجربة محدودة","video"],
["D-ID","https://www.d-id.com","ويب","تجربة محدودة","video"],
["DeepBrain AI","https://www.aistudios.com","ويب","تجربة محدودة","video"],
["Elai.io","https://elai.io","ويب","تجربة محدودة","video"],
["Colossyan","https://www.colossyan.com","ويب","تجربة محدودة","video"],
["Animaker","https://www.animaker.com","ويب","خطة مجانية محدودة","video"],
["Powtoon","https://www.powtoon.com","ويب","خطة مجانية محدودة","video"],
["FlexClip","https://www.flexclip.com","ويب","مجاني محدود","video"],
["Clipchamp","https://clipchamp.com","ويب/تطبيق","خطة مجانية","video"],
["Shotcut","https://shotcut.org","سطح مكتب","مفتوح المصدر","video"],
["Kdenlive","https://kdenlive.org","سطح مكتب","مفتوح المصدر","video"],
["OpenShot","https://www.openshot.org","سطح مكتب","مفتوح المصدر","video"],
["Olive Video Editor","https://www.olivevideoeditor.org","سطح مكتب","مفتوح المصدر","video"],
["Blender Video Sequence Editor","https://www.blender.org","سطح مكتب","مفتوح المصدر","video"],
["FFmpeg","https://ffmpeg.org","محلي/سطر أوامر","مفتوح المصدر","video"],
["LTX Video","https://ltx.video","محلي/ويب حسب المنتج","نماذج مفتوحة/خدمات محدودة","video"],
["Wan Video","https://github.com/Wan-Video/Wan2.1","محلي","مفتوح المصدر","video"],
["Stable Video Diffusion","https://github.com/Stability-AI/generative-models","محلي","أوزان/ترخيص حسب الإصدار","video"],
["AnimateDiff","https://github.com/guoyww/AnimateDiff","محلي","مفتوح المصدر","video"],
["VideoCrafter","https://github.com/AILab-CVC/VideoCrafter","محلي","مفتوح المصدر","video"],
["CogVideoX","https://github.com/THUDM/CogVideo","محلي","مفتوح المصدر","video"],
["LivePortrait","https://github.com/KwaiVGI/LivePortrait","محلي","مفتوح المصدر","video"],
["Kaiber","https://kaiber.ai","ويب","تحقق من العروض/الأرصدة الحالية","video"],

// ─── البرمجة وبناء التطبيقات (43) ───
["GitHub Copilot","https://github.com/features/copilot","إضافة/ويب","خطة مجانية محدودة","code"],
["Cursor","https://www.cursor.com","سطح مكتب","خطة مجانية محدودة","code"],
["Windsurf","https://windsurf.com","سطح مكتب","خطة مجانية محدودة","code"],
["Replit","https://replit.com","ويب","خطة مجانية محدودة","code"],
["Bolt.new","https://bolt.new","ويب","مجاني محدود","code"],
["Lovable","https://lovable.dev","ويب","مجاني محدود","code"],
["v0","https://v0.dev","ويب","مجاني محدود","code"],
["Base44","https://base44.com","ويب","خطة مجانية محدودة","code"],
["Firebase Studio","https://firebase.studio","ويب","مجاني محدود","code"],
["Google IDX","https://idx.google.com","ويب","مجاني/قد يتغير","code"],
["Amazon Q Developer","https://aws.amazon.com/q/developer","إضافة/سطح مكتب","خطة مجانية","code"],
["Codeium","https://codeium.com","إضافة","خطة مجانية","code"],
["Tabnine","https://www.tabnine.com","إضافة","خطة مجانية محدودة","code"],
["Continue","https://www.continue.dev","إضافة/محلي","مفتوح المصدر","code"],
["Cline","https://cline.bot","إضافة","مفتوح المصدر؛ يعتمد على مزود/محلي","code"],
["Roo Code","https://roocode.com","إضافة","مفتوح المصدر؛ يعتمد على مزود/محلي","code"],
["Aider","https://aider.chat","محلي/طرفية","مفتوح المصدر؛ نموذج محلي ممكن","code"],
["OpenHands","https://openhands.dev","محلي/استضافة","مفتوح المصدر","code"],
["SWE-agent","https://github.com/SWE-agent/SWE-agent","محلي","مفتوح المصدر","code"],
["GPT Engineer","https://github.com/AntonOsika/gpt-engineer","محلي","مفتوح المصدر","code"],
["gptme","https://gptme.org","محلي","مفتوح المصدر","code"],
["Mentat","https://github.com/AbanteAI/mentat","محلي","مفتوح المصدر","code"],
["Refact.ai","https://refact.ai","إضافة/محلي","خطة مجانية/محلي","code"],
["Sourcegraph Cody","https://sourcegraph.com/cody","إضافة","خطة مجانية محدودة","code"],
["Amazon CodeWhisperer","https://aws.amazon.com/codewhisperer","إضافة","خطة مجانية","code"],
["Blackbox AI","https://www.blackbox.ai","ويب/إضافة","مجاني محدود","code"],
["AskCodi","https://www.askcodi.com","ويب/إضافة","خطة محدودة","code"],
["CodeGeeX","https://codegeex.cn","إضافة","مجاني","code"],
["通义灵码 (Tongyi Lingma)","https://tongyi.aliyun.com/lingma","إضافة","مجاني وفق شروط الخدمة","code"],
["MarsCode","https://www.marscode.com","ويب/إضافة","مجاني محدود","code"],
["Zed AI","https://zed.dev/ai","سطح مكتب","ميزات مجانية/مزود مطلوب","code"],
["Visual Studio Code","https://code.visualstudio.com","سطح مكتب","مجاني؛ AI عبر إضافات","code"],
["VSCodium","https://vscodium.com","سطح مكتب","مفتوح المصدر","code"],
["JupyterLab","https://jupyter.org","محلي/ويب","مفتوح المصدر","code"],
["Google Colab","https://colab.research.google.com","ويب","مجاني بحدود","code"],
["Kaggle Notebooks","https://www.kaggle.com/code","ويب","مجاني بحدود","code"],
["Gitpod","https://www.gitpod.io","ويب","خطة مجانية محدودة","code"],
["CodeSandbox","https://codesandbox.io","ويب","خطة مجانية","code"],
["StackBlitz","https://stackblitz.com","ويب","خطة مجانية","code"],
["Blackbox Code Chat","https://www.blackbox.ai","ويب","مجاني محدود","code"],
["Pieces for Developers","https://pieces.app","سطح مكتب","خطة مجانية","code"],
["Devika","https://github.com/stitionai/devika","محلي","مفتوح المصدر","code"],
["GPT Pilot","https://github.com/Pythagora-io/gpt-pilot","محلي","مفتوح المصدر","code"],

// ─── الأتمتة والوكلاء وسير العمل (42) ───
["n8n","https://n8n.io","محلي/استضافة ذاتية","نسخة ذاتية الاستضافة مجانية","automation"],
["Node-RED","https://nodered.org","محلي/استضافة ذاتية","مفتوح المصدر","automation"],
["Activepieces","https://www.activepieces.com","محلي/سحابي","نسخة مفتوحة المصدر","automation"],
["Make","https://www.make.com","سحابي","خطة مجانية محدودة","automation"],
["Zapier","https://zapier.com","سحابي","خطة مجانية محدودة","automation"],
["IFTTT","https://ifttt.com","سحابي","خطة مجانية محدودة","automation"],
["Pipedream","https://pipedream.com","سحابي","خطة مجانية محدودة","automation"],
["Microsoft Power Automate","https://www.microsoft.com/power-platform/products/power-automate","سحابي/سطح مكتب","ميزات مجانية/تجربة","automation"],
["Power Automate Desktop","https://learn.microsoft.com/power-automate/desktop-flows","سطح مكتب","مجاني على Windows","automation"],
["UiPath Community","https://www.uipath.com","سطح مكتب/سحابي","خطة مجتمعية","automation"],
["Robocorp","https://robocorp.com","محلي/سحابي","خطة مجانية/مفتوح المصدر","automation"],
["Automa","https://www.automa.site","إضافة متصفح","مجاني","automation"],
["Bardeen","https://www.bardeen.ai","إضافة/ويب","خطة مجانية محدودة","automation"],
["Browserflow","https://browserflow.app","إضافة متصفح","خطة مجانية محدودة","automation"],
["Axiom.ai","https://axiom.ai","إضافة متصفح","خطة مجانية محدودة","automation"],
["Tasker","https://tasker.joaoapps.com","Android","مدفوع لمرة/تجربة","automation"],
["MacroDroid","https://www.macrodroid.com","Android","مجاني محدود","automation"],
["Automate","https://llamalab.com/automate","Android","مجاني محدود","automation"],
["Shortcuts","https://support.apple.com/guide/shortcuts","iOS","مجاني","automation"],
["Huginn","https://github.com/huginn/huginn","محلي/استضافة ذاتية","مفتوح المصدر","automation"],
["Windmill","https://www.windmill.dev","محلي/سحابي","نسخة مفتوحة المصدر","automation"],
["Kestra","https://kestra.io","محلي/سحابي","مفتوح المصدر","automation"],
["Apache Airflow","https://airflow.apache.org","محلي/سحابي","مفتوح المصدر","automation"],
["Prefect","https://www.prefect.io","محلي/سحابي","خطة مجانية/مفتوح المصدر","automation"],
["Dagster","https://dagster.io","محلي/سحابي","مفتوح المصدر","automation"],
["Temporal","https://temporal.io","محلي/سحابي","مفتوح المصدر","automation"],
["Dify","https://dify.ai","محلي/سحابي","نسخة مفتوحة المصدر","automation"],
["Flowise","https://flowiseai.com","محلي/استضافة ذاتية","مفتوح المصدر","automation"],
["Langflow","https://www.langflow.org","محلي/سحابي","مفتوح المصدر","automation"],
["LangChain","https://www.langchain.com","إطار عمل","مفتوح المصدر؛ يحتاج نموذجاً","automation"],
["LlamaIndex","https://www.llamaindex.ai","إطار عمل","مفتوح المصدر؛ يحتاج نموذجاً","automation"],
["CrewAI","https://www.crewai.com","محلي/إطار عمل","مفتوح المصدر","automation"],
["AutoGen","https://microsoft.github.io/autogen","محلي/إطار عمل","مفتوح المصدر","automation"],
["Semantic Kernel","https://learn.microsoft.com/semantic-kernel","محلي/إطار عمل","مفتوح المصدر","automation"],
["Haystack","https://haystack.deepset.ai","محلي/إطار عمل","مفتوح المصدر","automation"],
["SuperAGI","https://github.com/TransformerOptimus/SuperAGI","محلي","مفتوح المصدر","automation"],
["AgentGPT","https://agentgpt.reworkd.ai","ويب/محلي","مجاني محدود/قد يتطلب إعداداً","automation"],
["Browser Use","https://browser-use.com","محلي/إطار عمل","مفتوح المصدر؛ نموذج مطلوب","automation"],
["Open Interpreter","https://www.openinterpreter.com","محلي","مفتوح المصدر؛ نموذج محلي ممكن","automation"],
["TaskWeaver","https://github.com/microsoft/TaskWeaver","محلي","مفتوح المصدر","automation"],
["RPA for Python (TagUI)","https://tagui.readthedocs.io","محلي","مفتوح المصدر","automation"],
["Pabbly Connect","https://www.pabbly.com/connect","سحابي","تجربة/خطة محدودة حسب العرض","automation"],

// ─── الصوت والموسيقى والتفريغ (44) ───
["Whisper","https://github.com/openai/whisper","محلي","مفتوح المصدر","audio"],
["whisper.cpp","https://github.com/ggml-org/whisper.cpp","محلي","مفتوح المصدر","audio"],
["Whisper Web","https://huggingface.co/spaces/Xenova/whisper-web","متصفح","مجاني حسب توفر المساحة","audio"],
["MacWhisper","https://macwhisper.com","Mac","نسخة مجانية محدودة","audio"],
["Buzz","https://buzzcaptions.com","سطح مكتب","مفتوح المصدر","audio"],
["字幕 (Subtitle Edit)","https://www.nikse.dk/subtitleedit","سطح مكتب","مجاني","audio"],
["Vosk","https://alphacephei.com/vosk","محلي","مفتوح المصدر","audio"],
["Coqui STT","https://github.com/coqui-ai/STT","محلي","مفتوح المصدر","audio"],
["Piper TTS","https://github.com/rhasspy/piper","محلي","مفتوح المصدر","audio"],
["Kokoro TTS","https://github.com/hexgrad/kokoro","محلي","مفتوح المصدر","audio"],
["Coqui TTS","https://github.com/coqui-ai/TTS","محلي","مفتوح المصدر","audio"],
["Mimic 3","https://github.com/MycroftAI/mimic3","محلي","مفتوح المصدر","audio"],
["espeak NG","https://github.com/espeak-ng/espeak-ng","محلي","مفتوح المصدر","audio"],
["MaryTTS","https://github.com/marytts/marytts","محلي","مفتوح المصدر","audio"],
["Festival Speech Synthesis","https://www.cstr.ed.ac.uk/projects/festival","محلي","مفتوح المصدر","audio"],
["ElevenLabs","https://elevenlabs.io","ويب","مجاني محدود","audio"],
["PlayHT","https://play.ht","ويب","مجاني محدود/تجربة","audio"],
["Murf AI","https://murf.ai","ويب","مجاني محدود","audio"],
["NaturalReader","https://www.naturalreaders.com","ويب/تطبيق","مجاني محدود","audio"],
["TTSMaker","https://ttsmaker.com","ويب","مجاني بحدود","audio"],
["Narakeet","https://www.narakeet.com","ويب","تجربة محدودة","audio"],
["Luvvoice","https://luvvoice.com","ويب","مجاني محدود","audio"],
["TTSFree","https://ttsfree.com","ويب","مجاني بحدود","audio"],
["VoiceMaker","https://voicemaker.in","ويب","مجاني محدود","audio"],
["Speechify","https://speechify.com","ويب/تطبيق","مجاني محدود","audio"],
["Read Aloud","https://readaloud.app","إضافة/متصفح","مجاني","audio"],
["Adobe Podcast Enhance","https://podcast.adobe.com/enhance","ويب","مجاني محدود","audio"],
["Auphonic","https://auphonic.com","ويب","ساعات مجانية محدودة","audio"],
["Krisp","https://krisp.ai","تطبيق","خطة مجانية محدودة","audio"],
["Audo Studio","https://audo.ai","ويب","مجاني محدود","audio"],
["AudioStrip","https://www.audiostrip.co.uk","ويب","مجاني محدود","audio"],
["Ultimate Vocal Remover","https://ultimatevocalremover.com","سطح مكتب","مفتوح المصدر","audio"],
["Demucs","https://github.com/facebookresearch/demucs","محلي","مفتوح المصدر","audio"],
["Audacity","https://www.audacityteam.org","سطح مكتب","مفتوح المصدر","audio"],
["Ardour","https://ardour.org","سطح مكتب","مفتوح المصدر","audio"],
["LMMS","https://lmms.io","سطح مكتب","مفتوح المصدر","audio"],
["Suno","https://suno.com","ويب","مجاني محدود","audio"],
["Udio","https://www.udio.com","ويب","مجاني محدود/قد تتغير الشروط","audio"],
["Stable Audio","https://stableaudio.com","ويب","رصيد مجاني محدود","audio"],
["MusicGen","https://github.com/facebookresearch/audiocraft","محلي","مفتوح المصدر","audio"],
["Riffusion","https://www.riffusion.com","ويب","مجاني محدود","audio"],
["Soundraw","https://soundraw.io","ويب","تجربة/خطة محدودة","audio"],
["Beatoven.ai","https://www.beatoven.ai","ويب","مجاني محدود","audio"],
["Mubert","https://mubert.com","ويب","مجاني محدود","audio"],
];

// ═══════════════════════════════════════════════════════
// حالة الموقع
// ═══════════════════════════════════════════════════════
const state = { query:"", activeGroup:"الكل", saved:new Set() };
const aiState = { query:"", cat:"all" };

try {
const raw = localStorage.getItem(STORAGE_KEY);
if (raw) {
const arr = JSON.parse(raw);
if (Array.isArray(arr)) {
for (const id of arr) {
if (typeof id === "string") state.saved.add(id);
}
}
}
} catch { /* تجاهل */ }

const $ = (sel) => document.querySelector(sel);

const persistSaved = () => {
try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.saved])); }
catch { /* وضع التصفح الخاص */ }
};

const urlFor = (engine) => state.query ? engine.search(state.query) : engine.home;

// ═══════════════════════════════════════════════════════
// بطاقات مصادر البحث
// ═══════════════════════════════════════════════════════
function buildCard(engine) {
const wrap = document.createElement("div");
wrap.className = "platform-wrap";
wrap.dataset.id = engine.id;

const link = document.createElement("a");
link.className = "platform-card";
link.target = "_blank";
link.rel = "noopener noreferrer";

const badge = document.createElement("span");
badge.className = "badge";
badge.style.background = engine.color;
badge.textContent = engine.short;
badge.setAttribute("aria-hidden", "true");

const body = document.createElement("div");
body.className = "card-body";
const title = document.createElement("h3");
title.textContent = engine.name;
const hint = document.createElement("p");
hint.textContent = engine.hint;
body.append(title, hint);

link.append(badge, body);

const star = document.createElement("button");
star.type = "button";
star.className = "star";
star.setAttribute("aria-label", `حفظ ${engine.name}`);
star.innerHTML =
'<svg viewBox="0 0 24 24" aria-hidden="true">' +
'<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>' +
"</svg>";
star.addEventListener("click", (ev) => {
ev.preventDefault();
ev.stopPropagation();
toggleSaved(engine.id);
});

wrap.append(link, star);
return wrap;
}

function renderGrid() {
const grid = $("#grid");
grid.textContent = "";
for (const group of GROUPS) {
if (state.activeGroup !== "الكل" && state.activeGroup !== group) continue;
const items = ENGINES.filter((e) => e.group === group);
if (items.length === 0) continue;

const section = document.createElement("section");
const heading = document.createElement("h2");
heading.className = "group-title";
heading.textContent = group;

const cards = document.createElement("div");
cards.className = "cards";
for (const engine of items) cards.appendChild(buildCard(engine));

section.append(heading, cards);
grid.appendChild(section);
}
}

function refreshCards() {
document.querySelectorAll(".platform-wrap").forEach((wrap) => {
const engine = ENGINES.find((e) => e.id === wrap.dataset.id);
if (!engine) return;
const link = wrap.querySelector("a.platform-card");
const star = wrap.querySelector("button.star");
const isSaved = state.saved.has(engine.id);

link.href = urlFor(engine);
link.setAttribute("aria-label",
state.query ? `ابحث عن "${state.query}" في ${engine.name}` : `افتح ${engine.name}`);

star.classList.toggle("is-saved", isSaved);
star.setAttribute("aria-pressed", String(isSaved));
star.setAttribute("aria-label",
isSaved ? `إزالة ${engine.name} من المحفوظات` : `حفظ ${engine.name}`);
});
}

// ═══════════════════════════════════════════════════════
// شرائح مصادر البحث
// ═══════════════════════════════════════════════════════
function renderChips() {
const el = $("#chips");
el.textContent = "";
for (const group of FILTERS) {
const chip = document.createElement("button");
chip.type = "button";
chip.className = "chip" + (group === state.activeGroup ? " is-active" : "");
chip.textContent = group;
chip.setAttribute("aria-selected", String(group === state.activeGroup));
chip.addEventListener("click", () => {
if (state.activeGroup === group) return;
state.activeGroup = group;
renderChips();
renderGrid();
refreshCards();
});
el.appendChild(chip);
}
}

// ═══════════════════════════════════════════════════════
// المحفوظات
// ═══════════════════════════════════════════════════════
function updateSavedBadge() {
const count = $("#saved-count");
if (count) count.textContent = String(state.saved.size);
}

function renderSaved() {
const list = $("#saved-list"); const section = $("#saved-section");
if (!list || !section) return;
list.textContent = "";
section.hidden = false;

if (state.saved.size === 0) {
const p = document.createElement("p");
p.className = "empty";
p.textContent = "لا توجد مصادر محفوظة بعد — اضغط النجمة على أي بطاقة لحفظها هنا.";
list.appendChild(p);
return;
}

for (const engine of ENGINES) {
if (!state.saved.has(engine.id)) continue;
const a = document.createElement("a");
a.className = "saved-pill";
a.href = urlFor(engine);
a.target = "_blank";
a.rel = "noopener noreferrer";

const dot = document.createElement("span");
dot.className = "dot";
dot.style.background = engine.color;

a.append(dot, document.createTextNode(engine.name));
list.appendChild(a);
}
}

function toggleSaved(id) {
if (state.saved.has(id)) state.saved.delete(id);
else state.saved.add(id);
persistSaved();
updateSavedBadge();
refreshCards();
renderSaved();
}

// ═══════════════════════════════════════════════════════
// دليل أدوات الذكاء الاصطناعي
// ═══════════════════════════════════════════════════════
function renderAIChips() {
const el = $("#ai-chips");
if (!el) return;
el.textContent = "";

const mkChip = (label, value) => {
const chip = document.createElement("button");
chip.type = "button";
chip.className = "chip" + (aiState.cat === value ? " is-active" : "");
chip.textContent = label;
chip.setAttribute("aria-selected", String(aiState.cat === value));
chip.addEventListener("click", () => {
if (aiState.cat === value) return;
aiState.cat = value;
renderAIChips();
renderAI();
});
return chip;
};

el.appendChild(mkChip("الكل", "all"));
for (const cat of AI_CATS) el.appendChild(mkChip(cat.short, cat.id));
}

function renderAI() {
const grid = $("#ai-grid"); const countEl = $("#ai-count");
if (!grid) return;
grid.textContent = "";

const q = aiState.query.trim().toLowerCase();

const matches = AI_TOOLS.filter(([name, , , , cat]) => {
if (aiState.cat !== "all" && cat !== aiState.cat) return false;
if (q && !name.toLowerCase().includes(q)) return false;
return true;
});

if (countEl) countEl.textContent = `${matches.length} أداة`;

if (matches.length === 0) {
const p = document.createElement("p");
p.className = "ai-empty";
p.textContent = "لا توجد أدوات مطابقة — جرّب كلمة أخرى أو غيّر المجال.";
grid.appendChild(p);
return;
}

// تجميع حسب الفئة
const grouped = {};
for (const tool of matches) {
const cat = tool[4];
if (!grouped[cat]) grouped[cat] = [];
grouped[cat].push(tool);
}

const showTitles = aiState.cat === "all";

for (const cat of AI_CATS) {
const items = grouped[cat.id];
if (!items || items.length === 0) continue;

if (showTitles) {
const h = document.createElement("h3");
h.className = "ai-group-title";
h.style.setProperty("--cat-color", cat.color);
h.textContent = cat.full;
const count = document.createElement("span");
count.className = "ai-group-count";
count.textContent = items.length;
h.appendChild(count);
grid.appendChild(h);
}

const cards = document.createElement("div");
cards.className = "ai-cards";

for (const [name, url, how, avail] of items) {
const a = document.createElement("a");
a.className = "ai-card";
a.href = url;
a.target = "_blank";
a.rel = "noopener noreferrer";
a.setAttribute("aria-label", `${name} — ${avail}`);

const nameEl = document.createElement("div");
nameEl.className = "ai-name";
nameEl.textContent = name;
nameEl.title = name;

const meta = document.createElement("div");
meta.className = "ai-meta";

const howEl = document.createElement("span");
howEl.className = "ai-how";
howEl.textContent = how;

const availEl = document.createElement("span");
availEl.className = "ai-avail";
availEl.textContent = avail;

meta.append(howEl, availEl);
a.append(nameEl, meta);
cards.appendChild(a);
}
grid.appendChild(cards);
}
}

// ═══════════════════════════════════════════════════════
// ربط الأحداث
// ═══════════════════════════════════════════════════════
const input = $("#q"); const form = $("#search-form");

input.addEventListener("input", () => {
state.query = input.value.trim();
refreshCards();
renderSaved();
});

form.addEventListener("submit", (ev) => {
ev.preventDefault();
const q = input.value.trim();
if (!q) { input.focus(); return; }
window.open(
`https://www.google.com/search?q=${encodeURIComponent(q)}`,
"_blank",
"noopener,noreferrer",
);
});

const aiInput = $("#ai-q");
if (aiInput) {
aiInput.addEventListener("input", () => {
aiState.query = aiInput.value;
renderAI();
});
}

// ═══════════════════════════════════════════════════════
// الإقلاع
// ═══════════════════════════════════════════════════════
renderChips();
renderGrid();
refreshCards();
renderSaved();
updateSavedBadge();
renderAIChips();
renderAI();
})();
