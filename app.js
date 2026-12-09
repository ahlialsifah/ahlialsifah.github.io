/* Ahli Al-Sifah Team — membership website
   Static site (GitHub Pages) + Supabase (database, file storage, admin login).
   Members sign up without an account; only admins sign in. */
(() => {
"use strict";
/* refuse to run inside someone else's frame (clickjacking protection) */
if (window.top !== window.self) { document.documentElement.style.display = "none"; try { window.top.location = window.location.href; } catch (e) {} return; }
const CFG = window.AAS_CONFIG || {};
const TERMS_V = 2, STAFF_V = 1;
const PLEDGE={
en:"I, the player named above, confirm that I have read the terms below and the team's regulations, and I will abide by all of them. If I break any of these terms, I will accept the penalty set out for it.",
ar:"أتعهد أنا اللاعب المشار إليه أعلاه بأنني قد اطلعت على الشروط المذكورة أدناه واللائحة التنظيمية للفريق وسوف أتقيد بجميع هذه الشروط، وفي حالة ارتكابي لأية مخالفة لهذه الشروط سأتحمل العقوبة المنصوص عليها."};
const TERMS2={
en:[
 ["Attendance at team occasions","If a player fails to attend any occasion called by the team management (pitch maintenance, meetings, celebrations) without an acceptable excuse, they will be subject to a penalty decided by the team management."],
 ["Taking sides in fights","If a fight occurs between two parties and a player takes one side over the other, they will be subject to a fine or penalty decided by the team management."],
 ["Disorder and instructions","A player who deliberately causes disorder or does not follow the instructions of the coach or the coach's deputy will be temporarily suspended or penalised as decided by the team management, and permanently suspended if it is repeated."],
 ["Rough play","Deliberate rough play will result in a penalty decided by the team management."],
 ["Team property","Failing to look after team property (the pitch, balls, kit…) will make the player subject to a penalty."],
 ["Subscription","The subscription is collected at the start of each year. Non-payment will result in a penalty."],
 ["Opinions and complaints","Any player may express an opinion or complaint by informing the technical director or the coaches in a written message."],
 ["Coaches' authority","The coaches on the pitch act as they see fit during training. Anyone who opposes them will be subject to a penalty decided by the team management."],
 ["Offensive language","If a player uses language the coach considers offensive, the player will be warned, followed by suspension and a fine as determined by the coaches and the team management."],
 ["Deputy on other days","On days that are not main training days, the technical director appoints a deputy who holds the coaches' authority."],
 ["Resignation","A player who wishes to resign submits a request to one of the coaches and the management will consider it. A resignation fee of 10 rials applies if the request is accepted."],
 ["Absence from training","A player who stops attending training without an acceptable excuse and does not contact the coaches for 2 months will be held accountable and fined, and the team management will take the action it sees fit."]],
ar:[
 ["حضور مناسبات الفريق","في حالة تخلف اللاعب عن الحضور عن أي مناسبة تدعو إليها إدارة الفريق (إصلاح الملعب - اجتماعات - احتفالات) بدون أي عذر مقبول سوف يعرض نفسه للعقوبة حسب ما تقرره إدارة الفريق."],
 ["الانحياز في المشاجرات","في حالة حصول أي مشاجرة بين طرفين وقيام أحد اللاعبين بالانحياز إلى طرف دون آخر سوف يعرض نفسه للغرامة أو العقوبة حسب ما تقرره إدارة الفريق."],
 ["إثارة الفوضى","اللاعب الذي يقوم بتعمد إثارة الفوضى وعدم تأدية أوامر المدرب أو الشخص الذي ينوب عنه سوف يتعرض للإيقاف المؤقت أو العقوبة حسب ما تقرره إدارة الفريق، وإذا تكرر للإيقاف النهائي."],
 ["اللعب الخشن","تعمد اللعب الخشن سوف يحمل اللاعب العقوبة حسب ما تقرره إدارة الفريق."],
 ["ممتلكات الفريق","عدم المحافظة على ممتلكات الفريق (ساحة الملعب، الكور، الملابس ...) سوف يعرض اللاعب للعقوبة."],
 ["الاشتراك","موعد استلام الاشتراك بداية كل سنة، وفي حالة عدم الدفع سوف يعرض مرتكبه للعقوبة."],
 ["الرأي والتظلم","يحق لأي لاعب إبداء رأيه أو تظلمه عن طريق إبلاغ المدير الفني أو المدربين برسالة خطية."],
 ["صلاحية المدربين","المدربون في ساحة الملعب هم الذين يتصرفون بكل ما يرونه مناسبًا أثناء التدريب، ومن يعارضهم يعرض نفسه للعقوبة حسب ما تقرره إدارة الفريق."],
 ["الألفاظ المشينة","إذا تلفظ اللاعب بلفظ يعده المدرب مشينًا يُنذر اللاعب ثم يعقب بالإيقاف والغرامة حسب ما يحدده المدربون وإدارة الفريق."],
 ["النائب في الأيام غير الأساسية","في الأيام غير الأساسية للتدريب يعين المدير الفني شخصًا ينوب عنهم وله صلاحية المدربين."],
 ["الاستقالة","في حالة رغبة اللاعب في الاستقالة من الفريق يقدم طلبه لأحد المدربين وسوف تنظر الإدارة في طلبه، على أن تكون هناك مستحقات للاستقالة تبلغ (10) ريال في حالة تم قبول طلبه."],
 ["الانقطاع عن التمارين","في حال انقطاع اللاعب عن التمارين بدون عذر مقبول ولم يتواصل مع المدربين لمدة شهرين يعرض نفسه للمساءلة والغرامة، وسوف تتخذ إدارة الفريق ما تراه مناسبًا في حقه."]]
};

const STAFF_PLEDGE={
en:"I, the management member named above, confirm that I have read the terms below and the team's regulations. I will carry out the duties assigned to me honestly and faithfully in the interest of the team, and I accept the consequences of breaching these terms.",
ar:"أتعهد أنا عضو الإدارة المشار إليه أعلاه بأنني قد اطلعت على الشروط المذكورة أدناه واللائحة التنظيمية للفريق، وسأؤدي المهام الموكلة إليّ بأمانة وإخلاص لمصلحة الفريق، وأتحمل ما يترتب على مخالفة هذه الشروط."};
const STAFF_TERMS={
en:[
 ["Duties","I will carry out the duties assigned to me (training, organisation, finance, media or others) and attend management meetings regularly."],
 ["Fairness","I will treat all players fairly and equally, without favouritism or bias."],
 ["Role model","I will be a role model in conduct and language, on and off the pitch."],
 ["Confidentiality","I will keep players' personal data and the team's internal matters confidential and will not share them outside the management."],
 ["Financial integrity","I will handle team funds and subscriptions transparently, record every income and expense, and present the records to the management whenever asked."],
 ["Team property","I am responsible for safeguarding the team property and equipment in my custody and returning it when asked."],
 ["Management decisions","I will abide by decisions taken by the management majority, and raise any disagreement inside meetings, not in public."],
 ["Applying discipline","I will apply the penalties in the player membership form fairly and in writing, after hearing the player's side."],
 ["Conflict of interest","I will not take a management or coaching role with another team in the same competition without the management's approval."],
 ["Absence","I will inform the management in advance of any absence. Missing three consecutive meetings without an acceptable excuse allows the management to review my membership."],
 ["Resignation","If I wish to resign, I will submit a written request one month in advance and hand over all custody, funds and documents in my care."],
 ["Term","This membership runs for the current season and may be renewed by the management."]],
ar:[
 ["المهام","أؤدي المهام الموكلة إليّ (التدريب، التنظيم، المالية، الإعلام أو غيرها) وأحضر اجتماعات الإدارة بانتظام."],
 ["العدالة","أتعامل مع جميع اللاعبين بعدل ومساواة دون محاباة أو انحياز."],
 ["القدوة","ألتزم بأن أكون قدوة حسنة في السلوك والألفاظ داخل الملعب وخارجه."],
 ["السرية","أحافظ على سرية البيانات الشخصية للاعبين وشؤون الفريق الداخلية، ولا أتداولها خارج الإدارة."],
 ["النزاهة المالية","أتعامل مع أموال الفريق والاشتراكات بشفافية، وأوثّق كل إيراد ومصروف، وأقدّم السجلات للإدارة متى طُلب مني ذلك."],
 ["ممتلكات الفريق","أتحمل مسؤولية المحافظة على ممتلكات الفريق وعهده التي في حوزتي، وأعيدها عند الطلب."],
 ["قرارات الإدارة","ألتزم بالقرارات التي تتخذها الإدارة بالأغلبية، وأبدي أي اعتراض داخل الاجتماعات لا خارجها."],
 ["تطبيق العقوبات","أطبّق العقوبات الواردة في استمارة انتساب اللاعب بعدل وبشكل موثّق، بعد سماع رأي اللاعب."],
 ["تعارض المصالح","لا أتولى أي دور إداري أو تدريبي مع فريق آخر في المسابقة نفسها دون موافقة الإدارة."],
 ["الغياب","أبلغ الإدارة مسبقًا عن أي غياب، ويحق للإدارة مراجعة عضويتي في حال تغيبي عن ثلاثة اجتماعات متتالية دون عذر مقبول."],
 ["الاستقالة","في حال رغبتي في الاستقالة أقدّم طلبًا خطيًا قبل شهر، وأسلّم جميع العهد والأموال والمستندات التي بحوزتي."],
 ["المدة","تسري هذه العضوية طوال الموسم الحالي، وتجوز للإدارة تجديدها."]]
};

const BUILTIN = {
  player: { v: TERMS_V, pledge: PLEDGE, terms: TERMS2 },
  staff:  { v: STAFF_V, pledge: STAFF_PLEDGE, terms: STAFF_TERMS }
};
const POS = ["Goalkeeper","Defender","Midfielder","Forward"];
const POSL = {en:{Goalkeeper:["Goalkeeper","Goalkeepers","GK"],Defender:["Defender","Defenders","DEF"],Midfielder:["Midfielder","Midfielders","MID"],Forward:["Forward","Forwards","FWD"]},
 ar:{Goalkeeper:["حارس مرمى","حراس المرمى","حارس"],Defender:["مدافع","المدافعون","دفاع"],Midfielder:["لاعب وسط","لاعبو الوسط","وسط"],Forward:["مهاجم","المهاجمون","هجوم"]}};
const ROLES = ["TeamManager","TechnicalDirector","Coach","AssistantCoach","GoalkeeperCoach","Administrator","Treasurer","Media"];
const ROLEL = {en:{TeamManager:"Team Manager",TechnicalDirector:"Technical Director",Coach:"Coach",AssistantCoach:"Assistant Coach",GoalkeeperCoach:"Goalkeeper Coach",Administrator:"Administrator",Treasurer:"Treasurer",Media:"Media Officer"},
 ar:{TeamManager:"مدير الفريق",TechnicalDirector:"المدير الفني",Coach:"مدرب",AssistantCoach:"مساعد مدرب",GoalkeeperCoach:"مدرب حراس",Administrator:"إداري",Treasurer:"أمين الصندوق",Media:"مسؤول الإعلام"}};
const MEM = ["existing","new","transfer"];

const L = {
en:{club:"Ahli Al-Sifah Team",clubAlt:"فريق أهلي السيفة",since:"Est. 2010 · Sport · Culture · Volunteering · Community",lang:"العربية",
navSquad:"Squad",navJoin:"Join the team",navCheck:"My application",navField:"Book the field",newPw:"Password (only to create a new account)",cuMade:u=>`Account "${u}" created and added. Give them this username and password to sign in.`,cuTaken:"That username already has an account. Clear the password box to add the existing account.",cuNeedPw:"There is no account with this username yet. Type a password for them (10+ characters, upper and lowercase letters and a number) and press the button again to create it.",cuErr:"Couldn't create the account. Please try again.",linkT:"Public booking link",linkSub:"Send this link to anyone who wants to book the field. It opens the booking page only.",linkWa:"Share on WhatsApp",linkShareMsg:u=>`Book the Ahli Al-Sifah field here: ${u}`,pushT:"Notifications on this device",pushSub:"Get a notification on this phone or computer for every new booking request.",pushOn:"Turn on notifications",pushOff:"Turn off on this device",pushIsOn:"Notifications are on for this device.",pushOffDone:"Notifications are off for this device.",pushDenied:"Notifications are blocked for this site. Allow them in your browser or phone settings, then try again.",pushIOS:"On iPhone: tap Share → Add to Home Screen, open the site from the new icon, then try again.",pushNo:"This browser can't receive notifications. Try Chrome, or add the site to your home screen.",pushErr:"Couldn't turn on notifications. Please try again.",bPush:"Notify me when the team decides",bPushOn:"Done. You'll get a notification when your booking is confirmed or declined.",bWa:"Send to the team on WhatsApp",bWaMsg:(r,w,n)=>`Hello, I sent a field booking request.\n${w}\nName: ${n}\nBooking code: ${r}`,faWaNow:n=>`Tell ${n} on WhatsApp:`,faWaNum:"Team WhatsApp number (people can message it after booking)",fDurL:"Duration",fFromL:"From",fToL:"To",fMins:m=>`${m} min`,fPickDay:"Choose a day on the calendar to see the free times.",fNoTimes:"No free times for this length on this day. Try a shorter time or another day.",fDayBusy:"Already booked:",fDayFree:"The whole day is free.",fReqTag:"requested",fDurTxt:m=>m===60?"60 min (1 hour)":m===90?"90 min (1½ hours)":m===120?"120 min (2 hours)":`${m} min`,fsT:"Booking staff",fsSub:"People who can sign in only to the booking tab to confirm, decline and cancel bookings. They can't see members, contracts or anything else. The person must create their account on the site first.",fsUser:"Username",fsAdd:"Add booking staff",fsAdded:"Added.",fsNoUser:"No account with that username yet. Open sign-ups for a minute so they can create their account (Admin login → Create account), then add them here.",fsRemove:"Remove",fsNone:"No booking staff yet.",signedInStaff:n=>`Signed in as ${n} · booking staff`,fTitle:"Book the field",fSub:"Pick a day and a free hour. The team management confirms every booking.",fDayP:"Day",fNightP:"Night",fPer:(p,c)=>`${p} ${c} / hour`,fFrom:h=>`from ${h}`,fLegFree:"Available",fLegPend:"Requested",fLegBook:"Booked",fLegBlock:"Not available",fPast:"Passed",fClosed:"New bookings are closed for now. Please check again later.",fNoHours:"The field is closed on this day.",fHours:"How many hours?",fHr:n=>n===1?"1 hour":`${n} hours`,fTotal:(p,c)=>`Total: ${p} ${c}`,fPayNote:"Payment at the field.",fReqNote:"Someone else has requested this time. You can still request it; the team management decides.",bName:"Your name",bPhone:"Phone (WhatsApp)",bTeam:"Team or group (optional)",bNotes:"Notes (optional)",bSend:"Send booking request",bCancel:"Cancel",bSending:"Sending…",bDone:"Booking request sent!",bDoneSub:"The team management will confirm your booking. Keep this code to check its status:",bAnother:"Book another time",bNeed:"Enter your name and a valid phone number.",bErr:{BK_PAST:"That time has already passed. Please pick another.",BK_TAKEN:"Sorry, that time was just booked. Please pick another.",BK_BLOCKED:"That time is not available. Please pick another.",BK_LIMIT:"This phone number already has 3 active bookings.",BK_CLOSED:"New bookings are closed for now.",BK_FAR:"That day is too far ahead.",BK_HOURS:"Those hours are outside the opening hours.",def:"Couldn't send the request. Check your connection and try again."},bkChkT:"Check my booking",bkChkSub:"Enter the code you received after booking.",bkNone:"No booking found with that code.",bkSt:{pending:"Awaiting confirmation",confirmed:"Confirmed",rejected:"Not accepted",cancelled:"Cancelled"},tabField:"Field",faReq:"Booking requests",faUp:"Upcoming bookings",faHist:"Past, declined and cancelled",faNone:"Nothing here yet.",faOk:"Confirm",faNo:"Decline",faCancel:"Cancel booking",faWa:"WhatsApp",faSure:"Tap again",faWaOk:(n,d,t,h,p,c)=>`Hello ${n}, your booking at the Ahli Al-Sifah field is confirmed: ${d}, ${t} (${h}). Total ${p} ${c}, payable at the field.`,faWaNo:(n,d,t)=>`Hello ${n}, sorry, we could not confirm your booking for ${d}, ${t}. Please choose another time.`,faWaCan:(n,d,t)=>`Hello ${n}, your booking at the Ahli Al-Sifah field for ${d}, ${t} has been cancelled.`,faSet:"Field settings",faOpen:"Opens at",faClose:"Closes at",faNight:"Night price starts at",faDayPrice:"Day price per hour",faNightPrice:"Night price per hour",faCur:"Currency",faMax:"Longest booking",faAhead:"Bookable days ahead",faIsOpen:"Accept new booking requests",faNote:"Note shown to customers (optional)",faSave:"Save settings",faSaved:"Settings saved.",faBad:"Check the hours and prices: closing must be after opening, and prices can't be negative.",faBlockT:"Block times",faBlockSub:"Close the field for training, matches or maintenance. Blocked times can't be booked.",faDay:"Day",faFrom:"From",faTo:"To",faWhole:"Whole day",faReason:"Reason (optional)",faBlockAdd:"Block",faUnblock:"Remove",faBlocked:"Time blocked.",faAddT:"Add a booking (phone or walk-in)",faAdd:"Add confirmed booking",faAdded:"Booking added and confirmed.",faNeedDay:"Choose the day and time.",faTaken:"That time overlaps a confirmed booking or a blocked time.",faPastErr:"That time has already passed.",navAdmin:"Admin",
kPlayers:"Players",kStaff:"Management",kGroups:"Positions filled",kPending:"Awaiting approval",
squadTitle:"The squad",squadSub:"Approved players and management of Ahli Al-Sifah Team.",search:"Search by name…",all:"All",mgmt:"Management",eKindL:"Type",eKindNote:k=>k==="staff"?"This member will move to Management. Their contract will switch to the current management terms.":"This member will move to Players. Their contract will switch to the current player terms.",
empty:"No one matches.",emptyAll:"No approved members yet.",pending:"Pending",
s1:"Membership",s2:"Details",s3:"Documents",s4:"Contract",
q1:"How are you joining the team?",q1b:"Your membership status",q2:"Your details",q3:"Upload your documents",q4:"Read and sign your contract",
kPlayer:"Player",kPlayerD:"Signs the player membership form.",kMgmt:"Management",kMgmtD:"Coach, manager or administrator. Signs the management membership form.",
mExisting:"Existing member",mExistingD:"Already in Ahli Al-Sifah Team.",mNew:"New member",mNewD:"Joining a team for the first time.",mTransfer:"From another team",mTransferD:"Moving from another team — resignation document required.",
prevTeam:"Previous team name",
photo:"Your photo",photoHint:"A clear portrait photo of your face. After choosing it you can move, zoom and rotate it to fit the frame.",noPhoto:"Add a photo",cropTitle:"Adjust the photo",cropHint:"Drag to move. Use the slider, mouse wheel or two fingers to zoom. The frame shows exactly how it will look.",cropZoom:"Zoom",cropRot:"Rotate",cropReset:"Reset",cropOk:"Use this photo",cropCancel:"Cancel",cropAdj:"Adjust photo",phSaved:"Photo updated.",phNone:"This request has no photo yet. Use Edit to add one.",ePhotoL:"Member photo",ePhotoNew:"Change photo",ePhotoPend:"New photo ready. It will be saved when you press Save.",
name:"Full name",position:"Playing position",role:"Management role",choose:"Choose…",phone:"Contact number",idNo:"ID card / passport number",
privHint:"Your contact number, ID number and documents are visible only to the team management.",
docsHint:"Photo or PDF, up to 10 MB each. Only the team management can open these files.",
idCopy:"Copy of ID card or passport",idCopyHint:"Front side, with your name and number readable.",
resDoc:"Resignation / clearance document from your previous team",resDocHint:"The letter or form showing your resignation from your previous team was accepted.",
sign:"Type your name as your signature (max 20 characters)",agreeP:"I have read the player membership form above and pledge to abide by all its terms. If I am under 18, my parent or guardian has agreed on my behalf.",
agreeS:"I have read the management membership form above and pledge to abide by all its terms.",
back:"Back",next:"Continue",submit:"Sign & submit",sending:"Uploading and submitting…",
cTitleP:"Player Membership Form",cTitleS:"Management Membership Form",cSubP:"Ahli Al-Sifah Team — player undertaking",cSubS:"Ahli Al-Sifah Team — management member undertaking",
termsAddP:"Additional player terms",termsAddS:"Management member terms",ver:"Version",draft:"Draft — to be confirmed by the team management",
howTitle:"How it works",how1:"Choose Player or Management, and whether you are an existing, new or transferring member.",how2:"Add your photo, name and contact details.",how3:"Upload a copy of your ID — plus your resignation document if you come from another team.",how4:"Sign the contract. The management reviews and approves you.",
noLogin:"No account or login needed.",
doneTitle:"Application submitted!",doneSub:"Keep this code to check the status of your application later:",copyCode:"Copy code",pdfMine:"Download my contract (PDF)",another:"Submit another application",
eKind:"Choose Player or Management.",eMem:"Choose your membership status.",ePrev:"Enter the name of your previous team.",eName:"Enter your full name.",ePos:"Choose your playing position.",eRole:"Choose your management role.",ePhone:"Enter a valid contact number.",eId:"Enter your ID card or passport number.",ePhoto:"Add your photo.",eIdDoc:"Upload a copy of your ID card or passport.",eRes:"Upload the resignation document from your previous team.",eBig:"That file is larger than 10 MB.",eType:"Use a photo (JPG/PNG) or a PDF.",eSign:"Type your name as your signature.",eAgree:"Tick the box to agree to the contract.",
eDupPhone:"This phone number is already registered. Each person can register only once — contact the team management if this is a mistake.",eDupId:"This ID / passport number is already registered. Each person can register only once — contact the team management if this is a mistake.",eDupBoth:"This phone number and ID number are already registered. Each person can register only once.",checking:"Checking…",editBtn:"Edit",editTitle:n=>`Edit details — ${n}`,sigName:"Signature name (max 20 characters)",eSave:"Save changes",eSaved:"Details updated.",eSignNeed:"Enter a signature name (up to 20 characters).",pAppr:"APPROVED",presName:"Mubarak Said Aljabri",presTitle:"Team President",pApprOn:d=>`Approved ${d}`,eSubmit:"Couldn't submit. Check your connection and try again.",photoErr:"That photo couldn't be read. Try a JPG or PNG.",
chkTitle:"Check my application",chkSub:"Enter the code you received after submitting.",chkBtn:"Check",chkNone:"No application found with that code.",
stOk:"Approved",stWait:"Waiting for approval",submittedOn:"Submitted",
approvedBy:(n,d)=>`Approved by ${n} · ${d}`,
pwBtn:"Change password",pwTitle:"Change your password",pwCur:"Current password",pwNew:"New password (10+ characters, upper and lowercase letters and a number)",pwNew2:"Repeat new password",pwSave:"Save new password",pwCancel:"Cancel",pwShort:"Use a stronger password: at least 10 characters with uppercase and lowercase letters and a number.",pwMismatch:"The two new passwords don't match.",pwWrong:"Your current password is wrong.",pwSame:"Choose a password different from the current one.",pwDone:"Password changed. Use the new password next time you sign in.",loginTitle:"Admin sign in",loginSub:"Only the team management signs in here. Members don't need an account.",email:"Email",username:"Username",userHint:"Letters, numbers, dot, dash or underscore (3–30).",password:"Password",signInBtn:"Sign in",signUpBtn:"Create admin account",signOut:"Sign out",
lNeed:"Enter a username (3–30 letters or numbers) and a password of at least 8 characters.",lBad:"Wrong username or password.",lClosed:"New admin accounts are closed for security. Ask the team owner to open sign-up first.",lCreated:"Account created. Ask the team owner to add your username as an admin, then sign in.",lTaken:"That username is already taken.",lErr:"Couldn't sign in. Try again.",
notAdminT:"You're signed in, but not an admin yet",notAdminD:"Ask the team owner to add your email in Admin → Admins.",
adminTitle:"Admin desk",signedInAs:(n,o)=>`Signed in as ${n}${o?" · owner":""}`,rosterPdf:"Team roster PDF",xlsBtn:"Export Excel",xlsPrep:"Preparing Excel file…",xlsReady:"Excel file downloaded.",xlsErr:"The Excel tool could not load. Check the internet connection and try again.",xlsSheet:"Team",xlsH:["Reference","Name","Type","Position / role","Membership","Previous team","Phone","ID / passport","Status","Submitted","Approved on","Approved by","Contract version","Signature name"],xlsPlayer:"Player",viewBtn:"View contract",cvTitle:n=>`Contract — ${n}`,cvEdit:"Edit details",cvPdf:"Download PDF",cvClose:"Close",cvNote:"Edit the member details and the contract updates straight away. To change the terms for everyone, use Contract terms.",refresh:"Refresh",
tTotal:"Applications",tPending:"Pending",tPlayers:"Approved players",tStaff:"Approved management",
fPending:"Pending",fAll:"Everyone",fPlayers:"Players",fStaff:"Management",fTransfer:"Transfers",
tabRoles:"Roles",roleTitle:"Management roles",roleSub:"These are the roles people can choose when joining as management. Removing a role hides it from the sign-up form; members who already have it keep it.",roleAr:"Role name in Arabic",roleEn:"Role name in English (optional)",roleAdd:"Add role",roleAdded:"Role added.",roleNeed:"Enter the role name in Arabic.",roleExists:"That role already exists.",roleRemove:"Remove",roleRestore:"Restore",roleHidden:"Removed",roleUsed:n=>n===1?"1 member":`${n} members`,roleNone:"No roles yet.",tabReq:"Requests",tabInv:"Invite members",tabTerms:"Contracts",tabAdmins:"Admins",tabLog:"Activity",
emptyAdmin:"Nobody here yet.",approve:"Approve",unapprove:"Unapprove",contractPdf:"Contract PDF",idDocBtn:"ID copy",resDocBtn:"Resignation doc",remove:"Remove",sure:"Tap again to remove",noNumber:"no number",prevFrom:"from",
notAllowed:"That change wasn't allowed.",
invTitle:"Create an invite link",invSub:"Only people with a valid invite link can register. Choose how long the link works, then send it on WhatsApp.",
invExp:"Link expires after",invDate:"Expiry date and time",invMax:"Maximum sign-ups (optional)",invNote:"Note (optional, e.g. Players 2026)",invCreate:"Create invite link",invCreated:"Invite link created.",invList:"Invite links",invNone:"No invite links yet.",
invDays:{1:"1 day",3:"3 days",7:"7 days",14:"14 days",30:"30 days",c:"Choose a date…"},invBadDate:"Choose an expiry date in the future.",
invActive:"Active",invExpired:"Expired",invRevoked:"Revoked",invFull:"Full",invExpires:d=>`Expires ${d}`,invExpiredOn:d=>`Expired ${d}`,invUses:(u,m)=>m?`${u} of ${m} sign-ups`:`${u} sign-ups`,invRevoke:"Revoke",invShareBtn:"Share",invDelete:"Delete",invDelSure:"Tap again to delete permanently",invDeleted:"Invite link deleted permanently.",confirmMsg:"Confirm message",editMsg:"Edit message",msgConfirmed:"Message confirmed. You can share it now.",msgNeedConfirm:"Review the message and edit it if needed, then press Confirm message to enable sharing.",msgNoLink:"The message must include the link. Add it back before confirming.",
lockNoT:"Registration is by invitation",lockNoD:"Open the invite link the team management sent you. If you don't have one, ask the management for a link.",lockExpT:"This invite link has expired",lockExpD:"Ask the team management to send you a new invite link.",inviteOk:d=>`Your invite link is valid until ${d}.`,
invLinkL:"Team link",copyLink:"Copy link",copied:"Copied!",copyFail:"Couldn't copy. Select the text and copy it manually.",invMsgL:"Message (you can edit it)",copyMsg:"Copy message",whatsapp:"Send on WhatsApp",email2:"Send by email",
invMsg:(l,d)=>`Ahli Al-Sifah Team — membership registration\n\nThis link works until ${d}. Open the link, choose Player or Management, fill in your details, upload a copy of your ID (and your resignation document if you come from another team) and sign the membership form:\n${l}\n\nفريق أهلي السيفة — التسجيل في الفريق\nافتح الرابط، اختر لاعب أو عضو إدارة، أدخل بياناتك وارفع نسخة البطاقة (ومستند الاستقالة إذا كنت قادمًا من فريق آخر) ووقّع استمارة الانتساب.`,
edTitle:"Contract terms",edSub:"Edit the wording members sign. Publishing creates a new version; people who already signed keep the version they agreed to.",
edHelp:"Write one term per line. Start a line with a short heading and a colon to make it bold, e.g. \"Rough play: Deliberate rough play…\". If one language is left empty, the other is shown instead.",
edSave:"Publish new version",edReset:"Discard changes",edNeed:"Add at least one term.",edSaved:v=>`Published as version ${v}.`,edOwner:"Only the owner can change the contracts.",
edCurrent:(v,d)=>`Current version ${v}${d?" · published "+d:" · built-in"}`,
admTitle:"Admins",admSub:"The person first creates an account on this page (Admin → Create admin account) with a username and password. Then add their username here.",admAdd:"Add admin",admNoUser:"No account with that username yet. Ask them to create an admin account first.",admAdded:"Admin added.",owner:"Owner",
log:{fsAdd:(b,t)=>`${b} added ${t} to booking staff`,fsRm:(b,t)=>`${b} removed ${t} from booking staff`,bkOk:(b,t)=>`${b} confirmed the field booking ${t}`,bkNo:(b,t)=>`${b} declined the field booking ${t}`,bkCancel:(b,t)=>`${b} cancelled the field booking ${t}`,bkAdd:(b,t)=>`${b} added the field booking ${t}`,bkSet:(b)=>`${b} updated the field settings`,bkBlock:(b,t)=>`${b} blocked the field: ${t}`,bkUnblock:(b,t)=>`${b} reopened the field: ${t}`,roleAdd:(b,t)=>`${b} added the role ${t}`,roleRemove:(b,t)=>`${b} removed the role ${t}`,roleRestore:(b,t)=>`${b} restored the role ${t}`,edit:(b,t)=>`${b} edited the details of ${t}`,invite:(b,t)=>`${b} created invite link ${t}`,revoke:(b,t)=>`${b} revoked invite link ${t}`,delinv:(b,t)=>`${b} deleted invite link ${t}`,approve:(b,t)=>`${b} approved ${t}`,unapprove:(b,t)=>`${b} removed approval for ${t}`,remove:(b,t)=>`${b} removed ${t}`,addAdmin:(b,t)=>`${b} made ${t} an admin`,rmAdmin:(b,t)=>`${b} removed admin ${t}`,terms:(b,t)=>`${b} published ${t}`},
logEmpty:"No activity yet.",cVer:(k,v)=>`${k} contract v${v}`,someone:"An admin",
footer:"Ahli Al-Sifah Team · since 2010",
noCfg:"Setup needed: add your Supabase URL and key in config.js (see README).",loadErr:"Couldn't load the team data. Check your connection.",
preparing:"Preparing PDF…",pdfReady:"PDF downloaded.",pdfLib:"The PDF tool didn't load. Reload the page and try again.",needApproved:"Approve at least one member first.",
pName:"NAME",pId:"ID / PASSPORT",pPos:"POSITION",pRole:"ROLE",pContact:"CONTACT",pReg:"SUBMITTED",pStatus:"STATUS",pMem:"MEMBERSHIP",pRef:"REFERENCE",pApproved:"Approved by team management",pPending:"Pending approval",
pSig:"MEMBER SIGNATURE",pSigP:"PLAYER SIGNATURE",pSigned:"Signed electronically on ",pClub:"TEAM MANAGEMENT",pApprovedBy:(n,d)=>`Approved by ${n}, ${d}`,pSigLine:"Signature: ______________",pDateLine:"Date: ______________",
pRoster:(n,d)=>`Team roster · ${n} members · ${d}`,pMember:"MEMBER",pPosRole:"POSITION / ROLE",pFoot:(n,o)=>`Ahli Al-Sifah Team · since 2010 · page ${n} of ${o}`,pClubName:"AHLI AL-SIFAH TEAM",pMgmtSec:"MANAGEMENT",pPlayersSec:"PLAYERS"},
ar:{club:"فريق أهلي السيفة",clubAlt:"Ahli Al-Sifah Team",since:"تأسس 2010 · رياضة · ثقافة · تطوع · مجتمع",lang:"English",
navSquad:"الفريق",navJoin:"انضم للفريق",navCheck:"طلبي",navField:"حجز الملعب",newPw:"كلمة المرور (فقط لإنشاء حساب جديد)",cuMade:u=>`تم إنشاء الحساب "${u}" وإضافته. أعطه اسم المستخدم وكلمة المرور ليدخل بهما.`,cuTaken:"اسم المستخدم هذا لديه حساب مسبقًا. امسح خانة كلمة المرور لإضافة الحساب الموجود.",cuNeedPw:"لا يوجد حساب بهذا الاسم بعد. اكتب له كلمة مرور (10 أحرف أو أكثر، حروف كبيرة وصغيرة ورقم) واضغط الزر مرة أخرى لإنشاء الحساب.",cuErr:"تعذّر إنشاء الحساب. حاول مرة أخرى.",linkT:"رابط الحجز العام",linkSub:"أرسل هذا الرابط لأي شخص يريد حجز الملعب، ويفتح صفحة الحجز فقط.",linkWa:"مشاركة عبر واتساب",linkShareMsg:u=>`احجز ملعب أهلي السيفة من هنا: ${u}`,pushT:"الإشعارات على هذا الجهاز",pushSub:"استلم إشعارًا على هذا الهاتف أو الكمبيوتر عند كل طلب حجز جديد.",pushOn:"تفعيل الإشعارات",pushOff:"إيقاف على هذا الجهاز",pushIsOn:"الإشعارات مفعّلة على هذا الجهاز.",pushOffDone:"تم إيقاف الإشعارات على هذا الجهاز.",pushDenied:"الإشعارات محظورة لهذا الموقع. اسمح بها من إعدادات المتصفح أو الهاتف ثم حاول مرة أخرى.",pushIOS:"في الآيفون: اضغط مشاركة ← إضافة إلى الشاشة الرئيسية، وافتح الموقع من الأيقونة الجديدة، ثم حاول مرة أخرى.",pushNo:"هذا المتصفح لا يدعم الإشعارات. جرّب كروم، أو أضف الموقع إلى الشاشة الرئيسية.",pushErr:"تعذّر تفعيل الإشعارات. حاول مرة أخرى.",bPush:"أبلغني عند رد الفريق",bPushOn:"تم. سيصلك إشعار عند تأكيد حجزك أو رفضه.",bWa:"إرسال للفريق عبر واتساب",bWaMsg:(r,w,n)=>`مرحبًا، أرسلت طلب حجز للملعب.\n${w}\nالاسم: ${n}\nرمز الحجز: ${r}`,faWaNow:n=>`أبلغ ${n} عبر واتساب:`,faWaNum:"رقم واتساب الفريق (يراسله الناس بعد الحجز)",fDurL:"المدة",fFromL:"من",fToL:"إلى",fMins:m=>`${m} دقيقة`,fPickDay:"اختر يومًا من التقويم لرؤية الأوقات المتاحة.",fNoTimes:"لا توجد أوقات متاحة بهذه المدة في هذا اليوم. جرّب مدة أقصر أو يومًا آخر.",fDayBusy:"محجوز:",fDayFree:"اليوم كله متاح.",fReqTag:"مطلوب",fDurTxt:m=>m===60?"60 دقيقة (ساعة)":m===90?"90 دقيقة (ساعة ونصف)":m===120?"120 دقيقة (ساعتان)":`${m} دقيقة`,fsT:"فريق الحجوزات",fsSub:"أشخاص يدخلون إلى تبويب الحجز فقط لتأكيد الحجوزات ورفضها وإلغائها، ولا يرون الأعضاء أو العقود أو أي شيء آخر. يجب أن ينشئ الشخص حسابه في الموقع أولًا.",fsUser:"اسم المستخدم",fsAdd:"إضافة إلى فريق الحجوزات",fsAdded:"تمت الإضافة.",fsNoUser:"لا يوجد حساب بهذا الاسم بعد. افتح التسجيل لدقيقة لينشئ حسابه (دخول الإدارة ← إنشاء حساب)، ثم أضفه هنا.",fsRemove:"إزالة",fsNone:"لا يوجد أحد في فريق الحجوزات بعد.",signedInStaff:n=>`مسجّل الدخول باسم ${n} · فريق الحجوزات`,fTitle:"حجز الملعب",fSub:"اختر اليوم والساعة المتاحة، وتؤكد إدارة الفريق كل حجز.",fDayP:"نهارًا",fNightP:"ليلًا",fPer:(p,c)=>`${p} ${c} / الساعة`,fFrom:h=>`من ${h}`,fLegFree:"متاح",fLegPend:"مطلوب",fLegBook:"محجوز",fLegBlock:"غير متاح",fPast:"انتهى",fClosed:"استقبال الحجوزات الجديدة متوقف حاليًا. يرجى المحاولة لاحقًا.",fNoHours:"الملعب مغلق في هذا اليوم.",fHours:"كم ساعة؟",fHr:n=>n===1?"ساعة واحدة":n===2?"ساعتان":`${n} ساعات`,fTotal:(p,c)=>`الإجمالي: ${p} ${c}`,fPayNote:"الدفع في الملعب.",fReqNote:"هناك طلب آخر لهذا الوقت. يمكنك الطلب أيضًا، والقرار لإدارة الفريق.",bName:"الاسم",bPhone:"رقم الهاتف (واتساب)",bTeam:"الفريق أو المجموعة (اختياري)",bNotes:"ملاحظات (اختياري)",bSend:"إرسال طلب الحجز",bCancel:"إلغاء",bSending:"جارٍ الإرسال…",bDone:"تم إرسال طلب الحجز!",bDoneSub:"ستؤكد إدارة الفريق حجزك. احتفظ بهذا الرمز لمتابعة حالة الحجز:",bAnother:"حجز وقت آخر",bNeed:"أدخل اسمك ورقم هاتف صحيح.",bErr:{BK_PAST:"هذا الوقت انتهى. يرجى اختيار وقت آخر.",BK_TAKEN:"عذرًا، تم حجز هذا الوقت للتو. يرجى اختيار وقت آخر.",BK_BLOCKED:"هذا الوقت غير متاح. يرجى اختيار وقت آخر.",BK_LIMIT:"لدى هذا الرقم 3 حجوزات نشطة بالفعل.",BK_CLOSED:"استقبال الحجوزات الجديدة متوقف حاليًا.",BK_FAR:"هذا اليوم بعيد جدًا.",BK_HOURS:"هذه الساعات خارج أوقات العمل.",def:"تعذّر إرسال الطلب. تحقّق من الاتصال وحاول مجددًا."},bkChkT:"متابعة حجزي",bkChkSub:"أدخل الرمز الذي حصلت عليه بعد الحجز.",bkNone:"لا يوجد حجز بهذا الرمز.",bkSt:{pending:"بانتظار التأكيد",confirmed:"مؤكد",rejected:"لم يُقبل",cancelled:"ملغى"},tabField:"الملعب",faReq:"طلبات الحجز",faUp:"الحجوزات القادمة",faHist:"السابقة والمرفوضة والملغاة",faNone:"لا يوجد شيء بعد.",faOk:"تأكيد",faNo:"رفض",faCancel:"إلغاء الحجز",faWa:"واتساب",faSure:"اضغط مجددًا",faWaOk:(n,d,t,h,p,c)=>`مرحبًا ${n}، تم تأكيد حجزك في ملعب أهلي السيفة: ${d}، ${t} (${h}). الإجمالي ${p} ${c}، يُدفع في الملعب.`,faWaNo:(n,d,t)=>`مرحبًا ${n}، نعتذر، لم نتمكن من تأكيد حجزك يوم ${d}، ${t}. يرجى اختيار وقت آخر.`,faWaCan:(n,d,t)=>`مرحبًا ${n}، تم إلغاء حجزك في ملعب أهلي السيفة يوم ${d}، ${t}.`,faSet:"إعدادات الملعب",faOpen:"يفتح الساعة",faClose:"يغلق الساعة",faNight:"يبدأ السعر الليلي الساعة",faDayPrice:"سعر الساعة نهارًا",faNightPrice:"سعر الساعة ليلًا",faCur:"العملة",faMax:"أطول مدة للحجز",faAhead:"أيام الحجز المسبق",faIsOpen:"استقبال طلبات حجز جديدة",faNote:"ملاحظة تظهر للعملاء (اختياري)",faSave:"حفظ الإعدادات",faSaved:"تم حفظ الإعدادات.",faBad:"تحقّق من الساعات والأسعار: يجب أن يكون الإغلاق بعد الفتح، والأسعار لا تقل عن صفر.",faBlockT:"إغلاق أوقات",faBlockSub:"أغلق الملعب للتدريب أو المباريات أو الصيانة. لا يمكن حجز الأوقات المغلقة.",faDay:"اليوم",faFrom:"من",faTo:"إلى",faWhole:"اليوم كاملًا",faReason:"السبب (اختياري)",faBlockAdd:"إغلاق",faUnblock:"إزالة",faBlocked:"تم إغلاق الوقت.",faAddT:"إضافة حجز (هاتفي أو حضوري)",faAdd:"إضافة حجز مؤكد",faAdded:"تمت إضافة الحجز وتأكيده.",faNeedDay:"اختر اليوم والوقت.",faTaken:"هذا الوقت يتداخل مع حجز مؤكد أو وقت مغلق.",faPastErr:"هذا الوقت انتهى.",navAdmin:"الإدارة",
kPlayers:"لاعب",kStaff:"عضو إدارة",kGroups:"مراكز مكتملة",kPending:"بانتظار الاعتماد",
squadTitle:"تشكيلة الفريق",squadSub:"اللاعبون وأعضاء الإدارة المعتمدون في فريق أهلي السيفة.",search:"ابحث بالاسم…",all:"الكل",mgmt:"الإدارة",eKindL:"الصفة",eKindNote:k=>k==="staff"?"سينتقل هذا العضو إلى الإدارة، وسيتحوّل عقده إلى بنود الإدارة الحالية.":"سينتقل هذا العضو إلى اللاعبين، وسيتحوّل عقده إلى بنود اللاعبين الحالية.",
empty:"لا توجد نتائج مطابقة.",emptyAll:"لا يوجد أعضاء معتمدون بعد.",pending:"قيد المراجعة",
s1:"العضوية",s2:"البيانات",s3:"المستندات",s4:"العقد",
q1:"بأي صفة تنضم إلى الفريق؟",q1b:"حالة عضويتك",q2:"بياناتك",q3:"ارفع مستنداتك",q4:"اقرأ عقدك ووقّعه",
kPlayer:"لاعب",kPlayerD:"يوقّع استمارة انتساب اللاعب.",kMgmt:"عضو إدارة",kMgmtD:"مدرب أو مدير أو إداري، ويوقّع استمارة انتساب الإدارة.",
mExisting:"عضو حالي",mExistingD:"عضو في فريق أهلي السيفة حاليًا.",mNew:"عضو جديد",mNewD:"ينضم إلى فريق لأول مرة.",mTransfer:"منتقل من فريق آخر",mTransferD:"قادم من فريق آخر — يلزم إرفاق مستند الاستقالة.",
prevTeam:"اسم الفريق السابق",
photo:"صورتك",photoHint:"صورة شخصية واضحة للوجه. بعد اختيارها يمكنك تحريكها وتكبيرها وتدويرها لتناسب الإطار.",noPhoto:"أضف صورة",cropTitle:"اضبط الصورة",cropHint:"اسحب الصورة لتحريكها، واستخدم الشريط أو عجلة الفأرة أو إصبعين للتكبير. الإطار يُظهر الشكل النهائي تمامًا.",cropZoom:"تكبير",cropRot:"تدوير",cropReset:"إعادة ضبط",cropOk:"اعتماد الصورة",cropCancel:"إلغاء",cropAdj:"تعديل الصورة",phSaved:"تم تحديث الصورة.",phNone:"لا توجد صورة لهذا الطلب بعد. استخدم «تعديل» لإضافتها.",ePhotoL:"صورة العضو",ePhotoNew:"تغيير الصورة",ePhotoPend:"الصورة الجديدة جاهزة، وستُحفظ عند الضغط على حفظ.",
name:"الاسم الكامل",position:"مركز اللعب",role:"المنصب الإداري",choose:"اختر…",phone:"رقم التواصل",idNo:"رقم البطاقة الشخصية / الجواز",
privHint:"رقم التواصل ورقم البطاقة والمستندات لا يطّلع عليها إلا إدارة الفريق.",
docsHint:"صورة أو ملف PDF بحجم أقصاه 10 ميجابايت لكل ملف. لا يفتح هذه الملفات إلا إدارة الفريق.",
idCopy:"نسخة البطاقة الشخصية أو الجواز",idCopyHint:"الوجه الأمامي، بحيث يظهر الاسم والرقم بوضوح.",
resDoc:"مستند الاستقالة / إخلاء الطرف من الفريق السابق",resDocHint:"الخطاب أو الاستمارة التي تثبت قبول استقالتك من فريقك السابق.",
sign:"اكتب اسمك كتوقيع (20 حرفًا كحد أقصى)",agreeP:"اطلعت على استمارة انتساب اللاعب أعلاه وأتعهد بالتقيد بجميع شروطها، وإذا كان عمري أقل من 18 عامًا فقد وافق ولي أمري نيابةً عني.",
agreeS:"اطلعت على استمارة انتساب الإدارة أعلاه وأتعهد بالتقيد بجميع شروطها.",
back:"رجوع",next:"متابعة",submit:"وقّع وأرسل",sending:"جارٍ رفع الملفات والإرسال…",
cTitleP:"استمارة انتساب لاعب",cTitleS:"استمارة انتساب عضو إدارة",cSubP:"فريق أهلي السيفة — تعهد اللاعب",cSubS:"فريق أهلي السيفة — تعهد عضو الإدارة",
termsAddP:"الشروط الإضافية للاعب",termsAddS:"شروط عضو الإدارة",ver:"الإصدار",draft:"مسودة — بانتظار اعتماد إدارة الفريق",
howTitle:"طريقة التسجيل",how1:"اختر لاعب أو عضو إدارة، وحدد إن كنت عضوًا حاليًا أو جديدًا أو منتقلًا من فريق آخر.",how2:"أضف صورتك واسمك وبيانات التواصل.",how3:"ارفع نسخة من بطاقتك، ومستند الاستقالة إذا كنت قادمًا من فريق آخر.",how4:"وقّع العقد، وتراجع الإدارة طلبك وتعتمده.",
noLogin:"لا تحتاج إلى حساب أو تسجيل دخول.",
doneTitle:"تم إرسال طلبك!",doneSub:"احتفظ بهذا الرمز لمتابعة حالة طلبك لاحقًا:",copyCode:"نسخ الرمز",pdfMine:"تنزيل عقدي (PDF)",another:"تقديم طلب آخر",
eKind:"اختر لاعب أو عضو إدارة.",eMem:"اختر حالة عضويتك.",ePrev:"أدخل اسم فريقك السابق.",eName:"أدخل اسمك الكامل.",ePos:"اختر مركز لعبك.",eRole:"اختر منصبك الإداري.",ePhone:"أدخل رقم تواصل صحيحًا.",eId:"أدخل رقم البطاقة الشخصية أو الجواز.",ePhoto:"أضف صورتك.",eIdDoc:"ارفع نسخة من البطاقة الشخصية أو الجواز.",eRes:"ارفع مستند الاستقالة من فريقك السابق.",eBig:"حجم الملف أكبر من 10 ميجابايت.",eType:"استخدم صورة (JPG/PNG) أو ملف PDF.",eSign:"اكتب اسمك كتوقيع.",eAgree:"ضع علامة للموافقة على العقد.",
eDupPhone:"رقم الهاتف هذا مسجّل مسبقًا. يمكن لكل شخص التسجيل مرة واحدة فقط — تواصل مع إدارة الفريق إذا كان هناك خطأ.",eDupId:"رقم البطاقة / الجواز هذا مسجّل مسبقًا. يمكن لكل شخص التسجيل مرة واحدة فقط — تواصل مع إدارة الفريق إذا كان هناك خطأ.",eDupBoth:"رقم الهاتف ورقم البطاقة مسجّلان مسبقًا. يمكن لكل شخص التسجيل مرة واحدة فقط.",checking:"جارٍ التحقق…",editBtn:"تعديل",editTitle:n=>`تعديل بيانات — ${n}`,sigName:"اسم التوقيع (20 حرفًا كحد أقصى)",eSave:"حفظ التعديلات",eSaved:"تم تحديث البيانات.",eSignNeed:"أدخل اسم التوقيع (حتى 20 حرفًا).",pAppr:"تاريخ الاعتماد",presName:"مبارك سعيد الجابري",presTitle:"رئيس الفريق",pApprOn:d=>`اعتُمد بتاريخ ${d}`,eSubmit:"تعذّر الإرسال. تحقق من الاتصال وحاول مجددًا.",photoErr:"تعذّرت قراءة الصورة. جرّب صورة JPG أو PNG.",
chkTitle:"متابعة طلبي",chkSub:"أدخل الرمز الذي حصلت عليه بعد إرسال الطلب.",chkBtn:"تحقق",chkNone:"لا يوجد طلب بهذا الرمز.",
stOk:"معتمد",stWait:"بانتظار الاعتماد",submittedOn:"أُرسل في",
approvedBy:(n,d)=>`اعتمده ${n} · ${d}`,
pwBtn:"تغيير كلمة المرور",pwTitle:"تغيير كلمة المرور",pwCur:"كلمة المرور الحالية",pwNew:"كلمة المرور الجديدة (10 أحرف أو أكثر، حروف كبيرة وصغيرة ورقم)",pwNew2:"أعد كتابة كلمة المرور الجديدة",pwSave:"حفظ كلمة المرور الجديدة",pwCancel:"إلغاء",pwShort:"استخدم كلمة مرور أقوى: 10 أحرف على الأقل، تحتوي على حروف إنجليزية كبيرة وصغيرة ورقم.",pwMismatch:"كلمتا المرور الجديدتان غير متطابقتين.",pwWrong:"كلمة المرور الحالية غير صحيحة.",pwSame:"اختر كلمة مرور مختلفة عن الحالية.",pwDone:"تم تغيير كلمة المرور. استخدم الكلمة الجديدة في المرة القادمة.",loginTitle:"دخول الإدارة",loginSub:"تسجيل الدخول لإدارة الفريق فقط، ولا يحتاج الأعضاء إلى حساب.",email:"البريد الإلكتروني",username:"اسم المستخدم",userHint:"أحرف إنجليزية أو أرقام أو نقطة أو شرطة (3–30).",password:"كلمة المرور",signInBtn:"دخول",signUpBtn:"إنشاء حساب مشرف",signOut:"تسجيل الخروج",
lNeed:"أدخل اسم مستخدم (3–30 حرفًا إنجليزيًا أو رقمًا) وكلمة مرور من 8 أحرف على الأقل.",lBad:"اسم المستخدم أو كلمة المرور غير صحيحة.",lTaken:"اسم المستخدم مستخدم مسبقًا.",lClosed:"إنشاء حسابات المشرفين الجديدة مغلق لدواعٍ أمنية. اطلب من مالك الفريق فتح التسجيل أولًا.",lCreated:"تم إنشاء الحساب. اطلب من مالك الفريق إضافة اسم المستخدم كمشرف، ثم سجّل الدخول.",lErr:"تعذّر تسجيل الدخول. حاول مجددًا.",
notAdminT:"سجّلت الدخول، لكنك لست مشرفًا بعد",notAdminD:"اطلب من مالك الفريق إضافة بريدك من الإدارة ← المشرفون.",
adminTitle:"مكتب الإدارة",signedInAs:(n,o)=>`مسجّل باسم ${n}${o?" · المالك":""}`,rosterPdf:"قائمة الفريق PDF",xlsBtn:"تصدير Excel",xlsPrep:"جارٍ تجهيز ملف Excel…",xlsReady:"تم تنزيل ملف Excel.",xlsErr:"تعذّر تحميل أداة Excel. تحقّق من الاتصال بالإنترنت وحاول مجددًا.",xlsSheet:"الفريق",xlsH:["المرجع","الاسم","الصفة","المركز / الدور","العضوية","الفريق السابق","الهاتف","البطاقة / الجواز","الحالة","تاريخ التقديم","تاريخ الاعتماد","اعتمده","إصدار العقد","اسم التوقيع"],xlsPlayer:"لاعب",viewBtn:"عرض العقد",cvTitle:n=>`العقد — ${n}`,cvEdit:"تعديل البيانات",cvPdf:"تنزيل PDF",cvClose:"إغلاق",cvNote:"عدّل بيانات العضو وسيتحدّث العقد مباشرة. لتغيير البنود للجميع استخدم «بنود العقد».",refresh:"تحديث",
tTotal:"الطلبات",tPending:"قيد المراجعة",tPlayers:"لاعبون معتمدون",tStaff:"إداريون معتمدون",
fPending:"قيد المراجعة",fAll:"الجميع",fPlayers:"اللاعبون",fStaff:"الإدارة",fTransfer:"المنتقلون",
tabRoles:"المناصب",roleTitle:"المناصب الإدارية",roleSub:"هذه هي المناصب التي يختار منها من ينضم كعضو إدارة. حذف المنصب يخفيه من نموذج التسجيل، ويبقى لمن يحمله حاليًا.",roleAr:"اسم المنصب بالعربية",roleEn:"اسم المنصب بالإنجليزية (اختياري)",roleAdd:"إضافة منصب",roleAdded:"تمت إضافة المنصب.",roleNeed:"أدخل اسم المنصب بالعربية.",roleExists:"هذا المنصب موجود مسبقًا.",roleRemove:"حذف",roleRestore:"استعادة",roleHidden:"محذوف",roleUsed:n=>n===1?"عضو واحد":`${n} أعضاء`,roleNone:"لا توجد مناصب بعد.",tabReq:"الطلبات",tabInv:"دعوة الأعضاء",tabTerms:"العقود",tabAdmins:"المشرفون",tabLog:"سجل النشاط",
emptyAdmin:"لا يوجد أحد هنا بعد.",approve:"اعتماد",unapprove:"إلغاء الاعتماد",contractPdf:"العقد PDF",idDocBtn:"نسخة البطاقة",resDocBtn:"مستند الاستقالة",remove:"حذف",sure:"اضغط مجددًا للحذف",noNumber:"لا يوجد رقم",prevFrom:"من",
notAllowed:"هذا التغيير غير مسموح.",
invTitle:"إنشاء رابط دعوة",invSub:"لا يمكن التسجيل إلا عبر رابط دعوة صالح. اختر مدة صلاحية الرابط ثم أرسله عبر واتساب.",
invExp:"تنتهي صلاحية الرابط بعد",invDate:"تاريخ ووقت الانتهاء",invMax:"الحد الأقصى للتسجيلات (اختياري)",invNote:"ملاحظة (اختياري، مثل لاعبو 2026)",invCreate:"إنشاء رابط دعوة",invCreated:"تم إنشاء رابط الدعوة.",invList:"روابط الدعوة",invNone:"لا توجد روابط دعوة بعد.",
invDays:{1:"يوم واحد",3:"3 أيام",7:"7 أيام",14:"14 يومًا",30:"30 يومًا",c:"اختر تاريخًا…"},invBadDate:"اختر تاريخ انتهاء في المستقبل.",
invActive:"فعّال",invExpired:"منتهي",invRevoked:"ملغى",invFull:"مكتمل",invExpires:d=>`ينتهي ${d}`,invExpiredOn:d=>`انتهى ${d}`,invUses:(u,m)=>m?`${u} من ${m} تسجيل`:`${u} تسجيل`,invRevoke:"إلغاء الرابط",invShareBtn:"مشاركة",invDelete:"حذف نهائي",invDelSure:"اضغط مجددًا للحذف النهائي",invDeleted:"تم حذف رابط الدعوة نهائيًا.",confirmMsg:"تأكيد الرسالة",editMsg:"تعديل الرسالة",msgConfirmed:"تم تأكيد الرسالة، يمكنك مشاركتها الآن.",msgNeedConfirm:"راجع الرسالة وعدّلها إن لزم، ثم اضغط «تأكيد الرسالة» لتفعيل المشاركة.",msgNoLink:"يجب أن تحتوي الرسالة على الرابط. أعد إضافته قبل التأكيد.",
lockNoT:"التسجيل بالدعوة فقط",lockNoD:"افتح رابط الدعوة الذي أرسلته لك إدارة الفريق. إذا لم يكن لديك رابط، اطلبه من الإدارة.",lockExpT:"انتهت صلاحية رابط الدعوة",lockExpD:"اطلب من إدارة الفريق إرسال رابط دعوة جديد.",inviteOk:d=>`رابط الدعوة صالح حتى ${d}.`,
invLinkL:"رابط الفريق",copyLink:"نسخ الرابط",copied:"تم النسخ!",copyFail:"تعذّر النسخ. حدّد النص وانسخه يدويًا.",invMsgL:"الرسالة (يمكنك تعديلها)",copyMsg:"نسخ الرسالة",whatsapp:"إرسال عبر واتساب",email2:"إرسال بالبريد",
invMsg:(l,d)=>`فريق أهلي السيفة — التسجيل في الفريق\n\nهذا الرابط صالح حتى ${d}. افتح الرابط، اختر لاعب أو عضو إدارة، أدخل بياناتك وارفع نسخة البطاقة (ومستند الاستقالة إذا كنت قادمًا من فريق آخر) ووقّع استمارة الانتساب:\n${l}\n\nAhli Al-Sifah Team — open the link, choose Player or Management, upload your ID copy and sign the membership form.`,
edTitle:"بنود العقود",edSub:"عدّل نص العقد الذي يوقّعه الأعضاء. النشر ينشئ إصدارًا جديدًا، ومن وقّع سابقًا يبقى على الإصدار الذي وافق عليه.",
edHelp:"اكتب كل بند في سطر مستقل. لجعل عنوان البند بخط عريض ابدأ السطر بعنوان قصير ثم نقطتين، مثل: «اللعب الخشن: تعمد اللعب الخشن…». إذا تُركت إحدى اللغتين فارغة تُعرض اللغة الأخرى.",
edSave:"نشر إصدار جديد",edReset:"تجاهل التعديلات",edNeed:"أضف بندًا واحدًا على الأقل.",edSaved:v=>`تم النشر كإصدار ${v}.`,edOwner:"فقط المالك يمكنه تعديل العقود.",
edCurrent:(v,d)=>`الإصدار الحالي ${v}${d?" · نُشر "+d:" · الإصدار الأساسي"}`,
admTitle:"المشرفون",admSub:"ينشئ الشخص أولًا حسابًا من هذه الصفحة (الإدارة ← إنشاء حساب مشرف) باسم مستخدم وكلمة مرور، ثم أضف اسم المستخدم هنا.",admAdd:"إضافة مشرف",admNoUser:"لا يوجد حساب بهذا الاسم بعد. اطلب منه إنشاء حساب مشرف أولًا.",admAdded:"تمت إضافة المشرف.",owner:"المالك",
log:{fsAdd:(b,t)=>`${b} أضاف ${t} إلى فريق الحجوزات`,fsRm:(b,t)=>`${b} أزال ${t} من فريق الحجوزات`,bkOk:(b,t)=>`${b} أكّد حجز الملعب ${t}`,bkNo:(b,t)=>`${b} رفض حجز الملعب ${t}`,bkCancel:(b,t)=>`${b} ألغى حجز الملعب ${t}`,bkAdd:(b,t)=>`${b} أضاف حجز الملعب ${t}`,bkSet:(b)=>`${b} حدّث إعدادات الملعب`,bkBlock:(b,t)=>`${b} أغلق الملعب: ${t}`,bkUnblock:(b,t)=>`${b} أعاد فتح الملعب: ${t}`,roleAdd:(b,t)=>`${b} أضاف المنصب ${t}`,roleRemove:(b,t)=>`${b} حذف المنصب ${t}`,roleRestore:(b,t)=>`${b} استعاد المنصب ${t}`,edit:(b,t)=>`${b} عدّل بيانات ${t}`,invite:(b,t)=>`${b} أنشأ رابط الدعوة ${t}`,revoke:(b,t)=>`${b} ألغى رابط الدعوة ${t}`,delinv:(b,t)=>`${b} حذف رابط الدعوة ${t} نهائيًا`,approve:(b,t)=>`${b} اعتمد ${t}`,unapprove:(b,t)=>`${b} ألغى اعتماد ${t}`,remove:(b,t)=>`${b} حذف ${t}`,addAdmin:(b,t)=>`${b} عيّن ${t} مشرفًا`,rmAdmin:(b,t)=>`${b} أزال المشرف ${t}`,terms:(b,t)=>`${b} نشر ${t}`},
logEmpty:"لا يوجد نشاط بعد.",cVer:(k,v)=>`عقد ${k} الإصدار ${v}`,someone:"أحد المشرفين",
footer:"فريق أهلي السيفة · منذ 2010",
noCfg:"يلزم الإعداد: أضف رابط Supabase والمفتاح في ملف config.js (راجع README).",loadErr:"تعذّر تحميل بيانات الفريق. تحقق من الاتصال.",
preparing:"جارٍ تجهيز ملف PDF…",pdfReady:"تم تنزيل الملف.",pdfLib:"لم تُحمَّل أداة PDF. أعد تحميل الصفحة وحاول مجددًا.",needApproved:"اعتمد عضوًا واحدًا على الأقل أولًا.",
pName:"الاسم",pId:"البطاقة / الجواز",pPos:"المركز",pRole:"المنصب",pContact:"رقم التواصل",pReg:"تاريخ الطلب",pStatus:"الحالة",pMem:"العضوية",pRef:"رمز الطلب",pApproved:"معتمد من إدارة الفريق",pPending:"بانتظار الاعتماد",
pSig:"توقيع العضو",pSigP:"توقيع اللاعب",pSigned:"تم التوقيع إلكترونيًا بتاريخ ",pClub:"توقيع إدارة الفريق",pApprovedBy:(n,d)=>`اعتمده ${n} بتاريخ ${d}`,pSigLine:"التوقيع: ______________",pDateLine:"التاريخ: ______________",
pRoster:(n,d)=>`قائمة الفريق · ${n} عضو · ${d}`,pMember:"العضو",pPosRole:"المركز / المنصب",pFoot:(n,o)=>`فريق أهلي السيفة · منذ 2010 · صفحة ${n} من ${o}`,pClubName:"فريق أهلي السيفة",pMgmtSec:"الإدارة",pPlayersSec:"اللاعبون"}
};

/* ---------- helpers ---------- */
let LANG = "en";
try { LANG = localStorage.getItem("aas-lang") || "ar"; } catch (e) { LANG = "ar"; }
if (!L[LANG]) LANG = "en";
const T = k => L[LANG][k] ?? L.en[k];
const AR = () => LANG === "ar";
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ini = n => String(n || "?").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const fmtD = t => t ? new Date(t).toLocaleDateString(AR() ? "ar-OM" : "en-GB", {day:"numeric",month:"short",year:"numeric"}) : "—";
const fmtDT = t => t ? new Date(t).toLocaleString(AR() ? "ar-OM" : "en-GB", {day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}) : "";
const toLatin = s => String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const posName = (p, i = 0) => (POSL[LANG][p] || [p || "", p || "", p || ""])[i];
const roleName = r => { const d = (S.roles || []).find(x => x.key === r); if (d) return (AR() ? d.name_ar : (d.name_en || d.name_ar)) || r; return ROLEL[LANG][r] || r || ""; };
const activeRoles = () => (S.roles && S.roles.length) ? S.roles.filter(x => x.active).sort((p, q) => (p.sort - q.sort) || String(p.name_ar).localeCompare(q.name_ar)).map(x => x.key) : ROLES;
function fillRoleSelect() { const cur = $("fRole").value, keys = activeRoles(), sig = keys.join(",") + LANG + JSON.stringify(S.roles || []).length; if ($("fRole").dataset.sig === sig) return; $("fRole").dataset.sig = sig; $("fRole").innerHTML = `<option value="">${esc(T("choose"))}</option>` + keys.map(r => `<option value="${esc(r)}">${esc(roleName(r))}</option>`).join(""); $("fRole").value = keys.includes(cur) ? cur : ""; }
const isStaff = m => !!m && m.kind === "staff";
const subOf = m => isStaff(m) ? roleName(m.role) : posName(m.position);
const memName = m => T({existing:"mExisting",new:"mNew",transfer:"mTransfer"}[m] || "mNew");
const SITE = () => CFG.SITE_URL || (location.origin + location.pathname);
const USER_DOMAIN = "users.ahli-alsifah.app";   /* admins log in with a username; Supabase stores it as username@USER_DOMAIN */
const userOk = u => /^[a-z0-9._-]{3,30}$/.test(u);
const toLogin = u => { u = String(u || "").trim().toLowerCase(); return u.includes("@") ? u : `${u}@${USER_DOMAIN}`; };
const shortUser = e => String(e || "").replace("@" + USER_DOMAIN, "");
const inviteLink = code => `${SITE().replace(/[?#].*$/, "")}?i=${encodeURIComponent(code)}#join`;

const ok = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && window.supabase);
const sb = ok ? window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY) : null;
/* member photos are private: admins get short-lived signed links */
const PURL = { map: {}, at: 0 };
const photoUrl = p => (p && PURL.map[p]) || "";
async function signPhotos(list) {
  if (!sb || !S.me.admin) return;
  if (Date.now() - PURL.at > 5 * 3600e3) { PURL.map = {}; PURL.at = Date.now(); }
  const need = [...new Set((list || []).map(m => m && m.photo_path).filter(p => p && !PURL.map[p]))];
  for (let i = 0; i < need.length; i += 100) {
    const { data } = await sb.storage.from("photos").createSignedUrls(need.slice(i, i + 100), 6 * 3600);
    (data || []).forEach(d => { if (d && d.path && d.signedUrl) PURL.map[d.path] = d.signedUrl; });
  }
}
const strongPw = p => p.length >= 10 && /[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p);
const imgTag = m => m && m.photo_path ? `<img alt="" loading="lazy" src="${esc(photoUrl(m.photo_path))}">` : "";

const S = { squad: [], contracts: [], members: [], admins: [], logs: [], session: null, me: {admin:false, owner:false, name:""},
  f: "all", q: "", af: "pending", aq: "", at: "req", edKind: "player", edKey: "", step: 1,
  photoBlob: null, idFile: null, resFile: null, done: null, chk: null, invites: [], invSel: null, invite: null, inviteInfo: null };

/* ---------- contracts ---------- */
const latest = k => S.contracts.filter(c => c.kind === k).sort((a, b) => b.version - a.version)[0];
const curV = k => Math.max(BUILTIN[k].v, latest(k) ? latest(k).version : 0);
const fromRow = r => ({ v: r.version, at: r.created_at, pledge: r.pledge || null,
  terms: { en: (r.terms && r.terms.en || []).map(o => [o.t || "", o.b || ""]), ar: (r.terms && r.terms.ar || []).map(o => [o.t || "", o.b || ""]) } });
function getContract(k, v) {
  const row = S.contracts.find(c => c.kind === k && c.version === v);
  if (row) return fromRow(row);
  return BUILTIN[k];
}
const contractOf = m => getContract(isStaff(m) ? "staff" : "player", m.terms_version || BUILTIN[isStaff(m) ? "staff" : "player"].v);
const termsL = c => (c.terms[LANG] && c.terms[LANG].length) ? c.terms[LANG] : (c.terms[AR() ? "en" : "ar"] || []);
const pledgeL = c => c.pledge ? (c.pledge[LANG] || c.pledge[AR() ? "en" : "ar"] || "") : "";
const termLine = (t, i) => `${i + 1}. ${t[0] ? t[0] + ": " : ""}${t[1]}`;

/* ---------- language + routing ---------- */
function count(el, to) {
  const from = +el.dataset.v || 0; el.dataset.v = to;
  if (from === to || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = to; return; }
  const t0 = performance.now(), d = 700;
  const tick = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
function applyLang() {
  const h = document.documentElement; h.lang = LANG; h.dir = AR() ? "rtl" : "ltr";
  document.title = T("club");
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = T(e.dataset.t); });
  $("lang").textContent = T("lang"); $("lang").lang = AR() ? "en" : "ar";
  $("q").placeholder = T("search"); $("aq").placeholder = T("search");
  const cp = $("fPos").value, cr = $("fRole").value;
  $("fPos").innerHTML = `<option value="">${esc(T("choose"))}</option>` + POS.map(p => `<option value="${p}">${esc(posName(p))}</option>`).join("");
  $("fRole").dataset.sig = ""; fillRoleSelect();
  $("fPos").value = cp; if ([...$("fRole").options].some(o => o.value === cr)) $("fRole").value = cr;
  if (!$("pv").querySelector("img")) $("pv").textContent = T("noPhoto");
  $("invMsg").dataset.edited = "";
  render();
}
$("lang").addEventListener("click", () => { LANG = AR() ? "en" : "ar"; try { localStorage.setItem("aas-lang", LANG); } catch (e) {} applyLang(); });
function show() {
  const adm = !!S.me.admin;
  $("navRoster").hidden = !adm; $("navAdminLink").hidden = !!S.invLink && !adm; $("navField").hidden = !!S.invLink && !adm;
  let v = (location.hash || "").slice(1);
  if (!["roster","join","check","field","admin"].includes(v) || (v === "roster" && !adm) || (v === "field" && S.invLink && !adm)) v = adm ? "roster" : S.invLink ? "join" : "field";
  const fo = !adm && !!S.me.field;
  if (fo) { document.querySelectorAll("#nav a").forEach(a => { a.hidden = !["field", "admin"].includes(a.dataset.v); }); if (!["field", "admin"].includes(v)) v = "admin"; }
  else if (S.bookOnly && !adm) { document.querySelectorAll("#nav a").forEach(a => { a.hidden = a.dataset.v !== "field"; }); v = "field"; }
  document.querySelectorAll(".view").forEach(s => s.classList.toggle("on", s.id === "v-" + v));
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.dataset.v === v));
}
window.addEventListener("hashchange", () => { show(); window.scrollTo({ top: document.querySelector(".tabs").offsetTop, behavior: "smooth" }); });
let stKey = "";
function status(k) { stKey = k || ""; const s = $("status"); s.hidden = !k; s.textContent = k ? T(k) : ""; s.classList.toggle("warn", !!k); }

/* ---------- squad ---------- */
function card(m, i, pending) {
  const st = isStaff(m), badge = st ? roleName(m.role) : posName(m.position, 2);
  return `<article class="pc${st ? " staff" : ""}" style="--d:${i}">${imgTag(m) || `<div class="ini">${esc(ini(m.name))}</div>`}<span class="badge">${esc(badge)}</span>${pending ? `<span class="pend">${esc(T("pending"))}</span>` : ""}<div class="cap"><b>${esc(m.name)}</b><span>${esc(subOf(m))}</span></div></article>`;
}
function renderHero() {
  const pl = S.squad.filter(m => !isStaff(m)), sf = S.squad.filter(isStaff);
  count($("kP"), pl.length); count($("kS"), sf.length); count($("kG"), new Set(pl.map(m => m.position)).size);
  const pend = S.me.admin ? S.members.filter(m => m.status === "pending").length : 0;
  $("kPendBox").hidden = !pend; count($("kW"), pend);
  $("navDot").hidden = !pend; $("navDot").textContent = pend;
  $("kpis").hidden = !S.me.admin;
}
function renderRoster() {
  const all = S.squad, q = S.q.toLowerCase();
  const cnt = k => all.filter(m => k === "all" || (k === "staff" ? isStaff(m) : !isStaff(m) && m.position === k)).length;
  $("chips").innerHTML = ["all","staff",...POS].map(k => `<button type="button" class="chip${S.f === k ? " on" : ""}" data-f="${k}">${esc(k === "all" ? T("all") : k === "staff" ? T("mgmt") : posName(k, 1))}<small>${cnt(k)}</small></button>`).join("");
  if (!all.length) { $("roster").innerHTML = `<div class="empty">${esc(T("emptyAll"))} <a href="#join">${esc(T("navJoin"))} →</a></div>`; return; }
  const list = all.filter(m => !q || String(m.name || "").toLowerCase().includes(q));
  const groups = [["staff", T("mgmt"), list.filter(isStaff)], ...POS.map(p => [p, posName(p, 1), list.filter(m => !isStaff(m) && m.position === p)])]
    .filter(g => (S.f === "all" || S.f === g[0]) && g[2].length);
  if (!groups.length) { $("roster").innerHTML = `<div class="empty">${esc(T("empty"))}</div>`; return; }
  let i = 0;
  $("roster").innerHTML = groups.map(([, title, ms]) => `<div class="sec"><div class="sech"><h3>${esc(title)}</h3><span class="n">${ms.length}</span></div><div class="grid">${ms.sort((a, b) => String(a.name).localeCompare(b.name)).map(m => card(m, i++)).join("")}</div></div>`).join("");
}
$("chips").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; S.f = b.dataset.f; renderRoster(); });
$("q").addEventListener("input", e => { S.q = e.target.value.trim(); renderRoster(); });

/* ---------- join wizard ---------- */
const val = n => (document.querySelector(`input[name=${n}]:checked`) || {}).value || "";
function termsHTML(kind) {
  const st = kind === "staff", v = curV(kind), c = getContract(kind, v), pl = pledgeL(c);
  return `<h4>${esc(T(st ? "cTitleS" : "cTitleP"))}</h4><div style="color:var(--mute)">${esc(T(st ? "cSubS" : "cSubP"))}</div><span class="ver">${esc(T("ver"))} ${v}${st && v === 1 ? " · " + esc(T("draft")) : ""}</span>${pl ? `<p class="pledge">${esc(pl)}</p>` : ""}<b>${esc(T(st ? "termsAddS" : "termsAddP"))}</b><ol>${termsL(c).map(t => `<li>${t[0] ? `<b>${esc(t[0])}:</b> ` : ""}${esc(t[1])}</li>`).join("")}</ol>`;
}
function renderJoin() {
  const inv = S.inviteInfo, allowed = !!(inv && inv.valid) || !!S.done;
  $("locked").hidden = allowed; $("wizWrap").hidden = !allowed;
  if (!allowed) {
    const expired = !!(S.invite && inv && !inv.valid);
    $("lockT").textContent = T(expired ? "lockExpT" : "lockNoT"); $("lockD").textContent = T(expired ? "lockExpD" : "lockNoD");
    return;
  }
  if (inv && inv.valid && !S.done) $("noLoginInv").textContent = T("inviteOk")(fmtDT(inv.expires_at));
  $("wizard").hidden = !!S.done; $("done").hidden = !S.done;
  if (S.done) { $("doneCode").textContent = S.done.ref; return; }
  const k = val("kind") || "player", mem = val("mem");
  document.querySelectorAll(".step").forEach(s => s.classList.toggle("on", +s.dataset.s === S.step));
  document.querySelectorAll(".st").forEach(s => { const n = +s.dataset.s; s.classList.toggle("on", n === S.step); s.classList.toggle("done", n < S.step); });
  $("posWrap").hidden = k === "staff"; $("roleWrap").hidden = k !== "staff";
  $("prevWrap").hidden = mem !== "transfer"; $("resBox").hidden = mem !== "transfer";
  const key = k + LANG + curV(k);
  if ($("terms").dataset.k !== key) { $("terms").dataset.k = key; $("terms").innerHTML = termsHTML(k); $("terms").scrollTop = 0; }
  $("agreeT").textContent = T(k === "staff" ? "agreeS" : "agreeP");
  $("bBack").style.visibility = S.step > 1 ? "visible" : "hidden"; $("bBack").textContent = T("back");
  $("bNext").textContent = S.step < 4 ? T("next") : T("submit");
  $("idBox").classList.toggle("has", !!S.idFile); $("resBox").classList.toggle("has", !!S.resFile);
  $("idName").textContent = S.idFile ? S.idFile.name : ""; $("resName").textContent = S.resFile ? S.resFile.name : "";
  const off = !ok; [...$("f").elements].forEach(e => { e.disabled = off; });
}
document.querySelectorAll("input[name=kind],input[name=mem]").forEach(r => r.addEventListener("change", () => { $("fMsg").textContent = ""; renderJoin(); }));
function check(step) {
  const k = val("kind"), mem = val("mem");
  if (step === 1) { if (!k) return "eKind"; if (!mem) return "eMem"; if (mem === "transfer" && !$("fPrev").value.trim()) return "ePrev"; return ""; }
  if (step === 2) {
    if (!S.photoBlob) return "ePhoto";
    if ($("fName").value.trim().length < 2) return "eName";
    if (k === "player" && !$("fPos").value) return "ePos";
    if (k === "staff" && !$("fRole").value) return "eRole";
    if (!/^[+\d][\d\s-]{6,}$/.test(toLatin($("fPhone").value.trim()))) return "ePhone";
    if (toLatin($("fId").value.trim()).length < 4) return "eId";
    return "";
  }
  if (step === 3) { if (!S.idFile) return "eIdDoc"; if (mem === "transfer" && !S.resFile) return "eRes"; return ""; }
  if (!$("fSign").value.trim()) return "eSign";
  if (!$("fAgree").checked) return "eAgree";
  return "";
}
function pickDoc(input, key) {
  const f = input.files[0], m = $("fMsg"); m.className = "msg";
  if (!f) { S[key] = null; renderJoin(); return; }
  if (f.size > 10 * 1024 * 1024) { m.textContent = T("eBig"); m.classList.add("err"); input.value = ""; S[key] = null; renderJoin(); return; }
  if (!/^image\/(jpeg|png|webp)$|^application\/pdf$/.test(f.type)) { m.textContent = T("eType"); m.classList.add("err"); input.value = ""; S[key] = null; renderJoin(); return; }
  m.textContent = ""; S[key] = f; renderJoin();
}
$("fIdDoc").addEventListener("change", e => pickDoc(e.target, "idFile"));
$("fRes").addEventListener("change", e => pickDoc(e.target, "resFile"));
/* photo cropper: move, zoom, rotate inside a 3:4 frame; output 600x800 JPEG */
function cropPhoto(src) {
  return new Promise(async resolve => {
    let bmp; try { bmp = await createImageBitmap(src, { imageOrientation: "from-image" }); } catch (e) { try { bmp = await createImageBitmap(src); } catch (e2) { resolve(undefined); return; } }
    const CW = 300, CH = 400, dlg = $("crop"), cv = $("cropCv"), x = cv.getContext("2d"), z = $("cropZoom");
    const dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = CW * dpr; cv.height = CH * dpr;
    let rot = 0, scale = 1, base = 1, ox = 0, oy = 0;
    const dims = () => rot % 180 ? [bmp.height, bmp.width] : [bmp.width, bmp.height];
    const fit = () => { const [w, h] = dims(); base = Math.max(CW / w, CH / h); };
    const clamp = () => { const [w, h] = dims(), s = base * scale, mx = Math.max(0, (w * s - CW) / 2), my = Math.max(0, (h * s - CH) / 2); ox = Math.min(mx, Math.max(-mx, ox)); oy = Math.min(my, Math.max(-my, oy)); };
    const draw = (c, k) => { c.save(); c.fillStyle = "#fff"; c.fillRect(0, 0, CW * k, CH * k); c.translate((CW / 2 + ox) * k, (CH / 2 + oy) * k); c.rotate(rot * Math.PI / 180); const s = base * scale * k; c.drawImage(bmp, -bmp.width * s / 2, -bmp.height * s / 2, bmp.width * s, bmp.height * s); c.restore(); };
    const paint = () => {
      clamp(); draw(x, dpr);
      x.save(); x.scale(dpr, dpr); x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = 1.5; x.setLineDash([6, 5]);
      x.beginPath(); x.ellipse(CW / 2, CH * .4, CW * .3, CH * .27, 0, 0, Math.PI * 2); x.stroke(); x.restore();
    };
    const setZoom = v => { const n = Math.min(4, Math.max(1, v)); ox *= n / scale; oy *= n / scale; scale = n; z.value = n; paint(); };
    const pts = new Map(); let pinch = null;
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, s: scale }; } };
    cv.onpointermove = e => {
      const p = pts.get(e.pointerId); if (!p) return;
      if (pts.size === 1) { ox += e.clientX - p[0]; oy += e.clientY - p[1]; }
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2 && pinch) { const [a, b] = [...pts.values()]; setZoom(pinch.s * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d); } else paint();
    };
    cv.onpointerup = cv.onpointercancel = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; };
    cv.onwheel = e => { e.preventDefault(); setZoom(scale * (e.deltaY < 0 ? 1.08 : 1 / 1.08)); };
    z.oninput = () => setZoom(+z.value);
    $("cropRot").onclick = () => { rot = (rot + 90) % 360; fit(); ox = oy = 0; paint(); };
    $("cropReset").onclick = () => { rot = 0; fit(); scale = 1; z.value = 1; ox = oy = 0; paint(); };
    const done = async ok => {
      dlg.hidden = true; document.body.style.overflow = ""; document.removeEventListener("keydown", esc);
      if (!ok) return resolve(null);
      const c = document.createElement("canvas"); c.width = 600; c.height = 800; draw(c.getContext("2d"), 2);
      resolve(await new Promise(r => c.toBlob(r, "image/jpeg", .88)));
    };
    const esc = e => { if (e.key === "Escape") done(false); };
    $("cropOk").onclick = () => done(true); $("cropCancel").onclick = () => done(false);
    document.addEventListener("keydown", esc);
    fit(); z.value = 1; dlg.hidden = false; document.body.style.overflow = "hidden"; paint(); $("cropOk").focus();
  });
}
const setPv = (el, blob) => { el.innerHTML = `<img alt="" src="${URL.createObjectURL(blob)}">`; };
async function pickPhoto(src) {
  const blob = await cropPhoto(src);
  if (blob === undefined) { $("fMsg").textContent = T("photoErr"); $("fMsg").className = "msg err"; return; }
  if (!blob) return;
  S.photoSrc = src; S.photoBlob = blob; setPv($("pv"), blob); $("pvAdj").hidden = false;
}
$("fPhoto").addEventListener("change", async e => { const f = e.target.files[0]; e.target.value = ""; if (f) await pickPhoto(f); });
$("pvAdj").addEventListener("click", () => { if (S.photoSrc) pickPhoto(S.photoSrc); });
$("bBack").addEventListener("click", () => { if (S.step > 1) { S.step--; $("fMsg").textContent = ""; renderJoin(); } });
$("bNext").addEventListener("click", async () => {
  const m = $("fMsg"); m.className = "msg";
  const err = check(S.step);
  if (err) { m.textContent = T(err); m.classList.add("err"); return; }
  m.textContent = "";
  if (S.step === 2) {
    const btn = $("bNext"); btn.disabled = true; m.textContent = T("checking");
    const dup = await dupCheck(); btn.disabled = false; m.textContent = "";
    if (dup) { m.textContent = T(dup); m.classList.add("err"); return; }
  }
  if (S.step < 4) { S.step++; renderJoin(); $("f").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  await submit();
});
$("f").addEventListener("submit", e => e.preventDefault());
async function dupCheck() {
  try {
    const { data, error } = await sb.rpc("check_duplicate", { p_phone: toLatin($("fPhone").value.trim()), p_id: toLatin($("fId").value.trim()), p_invite: S.invite || "" });
    if (error || !data) return "";
    return data.phone && data.id ? "eDupBoth" : data.phone ? "eDupPhone" : data.id ? "eDupId" : "";
  } catch (e) { return ""; }
}
const extOf = f => f.type === "application/pdf" ? "pdf" : f.type === "image/png" ? "png" : f.type === "image/webp" ? "webp" : "jpg";
function newRef() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", b = crypto.getRandomValues(new Uint8Array(8)); return "AAS-" + [...b].map(v => A[v % A.length]).join(""); }
async function submit() {
  const m = $("fMsg"), btn = $("bNext"); btn.disabled = true; m.textContent = T("sending");
  try {
    const id = crypto.randomUUID(), ref = newRef(), k = val("kind"), mem = val("mem"), st = k === "staff";
    const up = async (bucket, path, body, type) => { const { error } = await sb.storage.from(bucket).upload(path, body, { contentType: type, upsert: false }); if (error) throw error; return path; };
    const dup = await dupCheck();
    if (dup) { m.textContent = T(dup); m.classList.add("err"); btn.disabled = false; return; }
    const [photo_path, id_doc_path, resignation_doc_path] = await Promise.all([
      up("photos", `${id}.jpg`, S.photoBlob, "image/jpeg"),
      up("documents", `${id}/id.${extOf(S.idFile)}`, S.idFile, S.idFile.type),
      mem === "transfer" ? up("documents", `${id}/resignation.${extOf(S.resFile)}`, S.resFile, S.resFile.type) : Promise.resolve(null)
    ]);
    const row = { id, ref, kind: k, membership: mem, previous_team: mem === "transfer" ? $("fPrev").value.trim() : null,
      name: $("fName").value.trim(), position: st ? null : $("fPos").value, role: st ? $("fRole").value : null,
      phone: toLatin($("fPhone").value.trim()), id_number: toLatin($("fId").value.trim()),
      photo_path, id_doc_path, resignation_doc_path, signed_name: $("fSign").value.trim().slice(0, 20), signed_at: new Date().toISOString(),
      terms_version: curV(k), lang: LANG, invite_code: S.invite };
    const { error } = await sb.from("members").insert(row);
    if (error) throw error;
    S.done = { ...row, status: "pending", created_at: row.signed_at };
    try { localStorage.setItem("aas-ref", ref); } catch (e) {}
    m.textContent = "";
    renderJoin(); window.scrollTo({ top: document.querySelector(".tabs").offsetTop, behavior: "smooth" });
  } catch (e) { console.error(e); const d = e && e.code === "23505" ? (/phone/.test(e.message || "") ? "eDupPhone" : "eDupId") : "eSubmit"; m.textContent = T(d); m.classList.add("err"); }
  btn.disabled = false;
}
async function copy(text, btn, msgEl) {
  const old = btn.textContent;
  try { await navigator.clipboard.writeText(text); btn.textContent = T("copied"); }
  catch (e) { if (msgEl) { msgEl.textContent = T("copyFail"); msgEl.className = "msg err"; } }
  setTimeout(() => { btn.textContent = old; }, 1600);
}
$("doneCopy").addEventListener("click", e => copy(S.done.ref, e.currentTarget, $("doneMsg")));
$("doneNew").addEventListener("click", () => {
  S.done = null; S.step = 1; S.photoBlob = null; S.photoSrc = null; S.idFile = null; S.resFile = null; $("pvAdj").hidden = true;
  $("f").reset(); $("pv").textContent = T("noPhoto"); $("terms").dataset.k = ""; renderJoin();
});

/* ---------- check application ---------- */
async function lookup(code) {
  const m = $("chkMsg"); m.className = "msg"; m.textContent = "…"; S.chk = null; renderCheck();
  const { data, error } = await sb.rpc("get_application", { p_ref: code });
  if (error || !data) { m.textContent = T("chkNone"); m.classList.add("err"); return; }
  m.textContent = ""; S.chk = data; renderCheck();
}
function renderCheck() {
  const a = S.chk;
  if (!a) { $("chkRes").innerHTML = ""; return; }
  const okd = a.status === "approved";
  $("chkRes").innerHTML = `<div class="result">${card(a, 0, !okd)}<div><h3>${esc(a.name)}</h3><p class="hint" style="margin:4px 0">${esc(subOf(a))}</p>
  <div class="state ${okd ? "ok" : "wait"}">${esc(okd ? T("stOk") : T("stWait"))}</div>
  <p class="hint">${esc(T("submittedOn"))} ${esc(fmtD(a.created_at))}${okd && a.decided_by_name ? `<br><span class="by">${esc(T("approvedBy")(a.decided_by_name, fmtD(a.decided_at)))}</span>` : ""}</p>
  </div></div>`;
}
$("chkForm").addEventListener("submit", e => { e.preventDefault(); const c = $("chkCode").value.trim(); if (c && ok) lookup(c); });

/* ---------- admin: auth ---------- */
async function refreshMe() {
  if (!S.session) { S.me = { admin: false, owner: false, field: false, name: "" }; return; }
  const { data } = await sb.rpc("whoami");
  S.me = { admin: !!(data && data.admin), owner: !!(data && data.owner), field: !!(data && data.field), name: (data && data.name) || shortUser(S.session.user.email) };
}
async function loadAdmin() {
  if (!S.me.admin) { S.members = []; S.logs = []; S.admins = []; S.invites = []; await loadFieldAdmin(); return; }
  const [m, l, a, inv] = await Promise.all([
    sb.from("members").select("*").order("created_at", { ascending: false }),
    sb.from("activity").select("*").order("at", { ascending: false }).limit(100),
    sb.from("admins").select("*").order("created_at"),
    sb.from("invites").select("*").order("created_at", { ascending: false })
  ]);
  S.members = m.data || []; S.logs = l.data || []; S.admins = a.data || []; S.invites = inv.data || [];
  await signPhotos(S.members);
  await loadFieldAdmin();
}
async function onAuth(session) {
  S.session = session; await refreshMe(); await Promise.all([loadAdmin(), loadPublic()]); render();
}
function loginMsg(k, err) { const m = $("lMsg"); m.textContent = T(k); m.className = "msg" + (err ? " err" : " ok"); }
$("lIn").addEventListener("click", async () => {
  const u = $("lEmail").value.trim().toLowerCase(), password = $("lPass").value;
  if (!(userOk(u) || u.includes("@")) || password.length < 8) return loginMsg("lNeed", 1);
  const { error } = await sb.auth.signInWithPassword({ email: toLogin(u), password });
  if (error) return loginMsg(/invalid/i.test(error.message) ? "lBad" : "lErr", 1);
  $("lMsg").textContent = "";
});
$("lUp").addEventListener("click", async () => {
  const u = $("lEmail").value.trim().toLowerCase(), password = $("lPass").value;
  if (!userOk(u)) return loginMsg("lNeed", 1);
  if (!strongPw(password)) return loginMsg("pwShort", 1);
  const { data, error } = await sb.auth.signUp({ email: toLogin(u), password, options: { data: { username: u } } });
  if (error) return loginMsg(/registered|exists/i.test(error.message) ? "lTaken" : /not allowed|disabled/i.test(error.message) ? "lClosed" : "lErr", 1);
  if (data && data.user && Array.isArray(data.user.identities) && !data.user.identities.length) return loginMsg("lTaken", 1);
  loginMsg("lCreated");
});
const signOut = async () => { await sb.auth.signOut(); };
/* change password (admin) */
const pwMsg = (k, err) => { const m = $("pwMsg"); m.textContent = T(k); m.className = "msg" + (err ? " err" : " ok"); };
$("pwOpen").addEventListener("click", () => { $("pwBox").hidden = !$("pwBox").hidden; $("pwMsg").textContent = ""; if (!$("pwBox").hidden) $("pwCur").focus(); });
$("pwCancel").addEventListener("click", () => { $("pwBox").hidden = true; ["pwCur","pwNew","pwNew2"].forEach(i => { $(i).value = ""; }); });
$("pwSave").addEventListener("click", async () => {
  const cur = $("pwCur").value, n1 = $("pwNew").value, n2 = $("pwNew2").value, b = $("pwSave");
  if (!strongPw(n1)) return pwMsg("pwShort", 1);
  if (n1 !== n2) return pwMsg("pwMismatch", 1);
  if (n1 === cur) return pwMsg("pwSame", 1);
  b.disabled = true;
  try {
    const { error: e1 } = await sb.auth.signInWithPassword({ email: S.session.user.email, password: cur });
    if (e1) { pwMsg("pwWrong", 1); return; }
    const { error: e2 } = await sb.auth.updateUser({ password: n1 });
    if (e2) { pwMsg("lErr", 1); return; }
    ["pwCur","pwNew","pwNew2"].forEach(i => { $(i).value = ""; });
    pwMsg("pwDone");
  } finally { b.disabled = false; }
});
$("lOut").addEventListener("click", signOut); $("lOut2").addEventListener("click", signOut);
/* admins are signed out automatically after 30 minutes without activity */
let lastAct = Date.now();
for (const ev of ["pointerdown", "keydown", "scroll", "touchstart"]) addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true });
setInterval(() => { if (S.session && Date.now() - lastAct > 30 * 60e3) { lastAct = Date.now(); signOut(); } }, 60e3);
$("aRefresh").addEventListener("click", async () => { await loadAdmin(); await loadPublic(); render(); });

/* ---------- admin: desk ---------- */
async function addLog(type, target, target_name) {
  try { await sb.from("activity").insert({ type, target, target_name, by_user: S.session.user.id, by_name: S.me.name }); } catch (e) {}
}
function renderAdmin() {
  const fo = !S.me.admin && !!S.me.field;
  $("aLogin").hidden = !ok || !!S.session; $("aNo").hidden = !S.session || S.me.admin || fo; $("aDesk").hidden = !S.session || !(S.me.admin || fo);
  if (S.session && !S.me.admin && !fo) $("aNoWho").textContent = shortUser(S.session.user.email);
  $("aRoster").hidden = $("aXls").hidden = $("tiles").hidden = fo;
  if (fo) {
    $("aWho").textContent = T("signedInStaff")(S.me.name); S.at = "field";
    $("aTabs").innerHTML = `<button type="button" data-at="field" class="on">${esc(T("tabField"))}</button>`;
    document.querySelectorAll(".apane").forEach(p => p.classList.toggle("on", p.id === "ap-field"));
    renderFieldAdmin(); return;
  }
  if (!S.me.admin) return;
  $("aWho").textContent = T("signedInAs")(S.me.name, S.me.owner);
  const all = S.members, ap = all.filter(m => m.status === "approved"), pend = all.length - ap.length;
  $("tiles").innerHTML = [["tTotal", all.length, ""], ["tPending", pend, pend ? "hl" : ""], ["tPlayers", ap.filter(m => !isStaff(m)).length, ""], ["tStaff", ap.filter(isStaff).length, ""]]
    .map(([k, v, c]) => `<div class="tile ${c}"><b>${v}</b><span>${esc(T(k))}</span></div>`).join("");
  const bkPend = S.bks.filter(b => b.status === "pending" && isUpcoming(b)).length;
  const tabs = [["req", "tabReq"], ["field", "tabField"], ["inv", "tabInv"], ["roles", "tabRoles"], ...(S.me.owner ? [["terms", "tabTerms"], ["admins", "tabAdmins"]] : []), ["log", "tabLog"]];
  if (!tabs.some(t => t[0] === S.at)) S.at = "req";
  $("aTabs").innerHTML = tabs.map(([k, l]) => `<button type="button" data-at="${k}" class="${S.at === k ? "on" : ""}">${esc(T(l))}${k === "req" && pend ? ` (${pend})` : ""}${k === "field" && bkPend ? ` (${bkPend})` : ""}</button>`).join("");
  document.querySelectorAll(".apane").forEach(p => p.classList.toggle("on", p.id === "ap-" + S.at));
  renderReq(); renderInvite(); renderRoles(); renderEditor(); renderAdmins(); renderLog(); renderFieldAdmin();
}
$("aTabs").addEventListener("click", e => { const b = e.target.closest("[data-at]"); if (!b) return; S.at = b.dataset.at; $("aMsg").textContent = ""; renderAdmin(); });
function renderReq() {
  const all = S.members;
  const fk = [["pending", "fPending", m => m.status === "pending"], ["all", "fAll", () => true], ["player", "fPlayers", m => !isStaff(m)], ["staff", "fStaff", isStaff], ["transfer", "fTransfer", m => m.membership === "transfer"]];
  $("aChips").innerHTML = fk.map(([k, t, f]) => `<button type="button" class="chip${S.af === k ? " on" : ""}" data-f="${k}">${esc(T(t))}<small>${all.filter(f).length}</small></button>`).join("");
  const flt = (fk.find(x => x[0] === S.af) || fk[0])[2], q = S.aq.toLowerCase();
  const list = all.filter(flt).filter(m => !q || String(m.name).toLowerCase().includes(q))
    .sort((a, b) => ((a.status === "approved") - (b.status === "approved")) || String(b.created_at).localeCompare(a.created_at));
  if (!list.length) { $("aRows").innerHTML = `<div class="empty">${esc(T("emptyAdmin"))}</div>`; return; }
  $("aRows").innerHTML = list.map((m, i) => {
    const okd = m.status === "approved", st = isStaff(m), old = (m.terms_version || 0) < curV(st ? "staff" : "player");
    return `<div class="row${okd ? "" : " pendrow"}" style="--d:${i}"><div class="av${m.photo_path ? " avbtn" : ""}"${m.photo_path ? ` data-a="ph" data-id="${esc(m.id)}" role="button" tabindex="0" title="${esc(T("cropAdj"))}"` : ""}>${imgTag(m) || esc(ini(m.name))}</div>
    <div><b>${esc(m.name)}</b>${st ? `<span class="tag s">${esc(T("mgmt"))}</span>` : ""}<span class="tag${m.membership === "transfer" ? " p" : ""}">${esc(memName(m.membership))}</span>${okd ? `<span class="tag">${esc(T("stOk"))}</span>` : `<span class="tag p">${esc(T("pending"))}</span>`}
    <div class="meta">${esc(subOf(m))}${m.previous_team ? ` · ${esc(T("prevFrom"))} ${esc(m.previous_team)}` : ""} · ${m.phone ? `<span class="ltr">${esc(m.phone)}</span>` : esc(T("noNumber"))}${m.id_number ? ` · <span class="ltr">${esc(m.id_number)}</span>` : ""} · <span class="ltr">${esc(m.ref)}</span> · ${esc(T("submittedOn"))} ${esc(fmtD(m.created_at))}${old ? ` · ${esc(T("ver"))} ${m.terms_version}` : ""}</div>
    ${okd && m.decided_by_name ? `<div class="meta by">${esc(T("approvedBy")(m.decided_by_name, fmtD(m.decided_at)))}</div>` : ""}</div>
    <div class="acts">
      <button data-a="ap" data-id="${esc(m.id)}" class="${okd ? "ghost" : ""}">${esc(okd ? T("unapprove") : T("approve"))}</button>
      ${m.id_doc_path ? `<button data-a="doc" data-p="${esc(m.id_doc_path)}" class="ghost">${esc(T("idDocBtn"))}</button>` : ""}
      ${m.resignation_doc_path ? `<button data-a="doc" data-p="${esc(m.resignation_doc_path)}" class="ghost">${esc(T("resDocBtn"))}</button>` : ""}
      ${m.photo_path ? `<button data-a="ph" data-id="${esc(m.id)}" class="ghost">${esc(T("cropAdj"))}</button>` : ""}
      <button data-a="edit" data-id="${esc(m.id)}" class="ghost">${esc(T("editBtn"))}</button>
      <button data-a="view" data-id="${esc(m.id)}" class="ghost">${esc(T("viewBtn"))}</button>
      <button data-a="pdf" data-id="${esc(m.id)}" class="ghost">${esc(T("contractPdf"))}</button>
      <button data-a="rm" data-id="${esc(m.id)}" class="dan">${esc(T("remove"))}</button>
    </div></div>`;
  }).join("");
}
$("aChips").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; S.af = b.dataset.f; renderReq(); });
$("aq").addEventListener("input", e => { S.aq = e.target.value.trim(); renderReq(); });
$("aRows").addEventListener("click", async e => {
  const b = e.target.closest("button[data-a], .avbtn[data-a]"); if (!b) return;
  const a = b.dataset.a, msg = $("aMsg"); msg.className = "msg"; msg.textContent = "";
  if (a === "doc") {
    const w = window.open("", "_blank");
    const { data, error } = await sb.storage.from("documents").createSignedUrl(b.dataset.p, 300);
    if (error || !data) { if (w) w.close(); msg.textContent = T("notAllowed"); msg.classList.add("err"); return; }
    if (w) w.location = data.signedUrl; else location.href = data.signedUrl;
    return;
  }
  const m = S.members.find(x => x.id === b.dataset.id); if (!m) return;
  if (a === "pdf") return contractPdf(m, msg);
  if (a === "view") return viewContract(m);
  if (a === "edit") return openEdit(m);
  if (a === "ph") return adjustRowPhoto(m, msg);
  if (a === "rm" && b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = T("sure"); setTimeout(() => { if (b.isConnected) { b.dataset.sure = ""; b.textContent = T("remove"); } }, 4000); return; }
  b.disabled = true;
  try {
    if (a === "ap") {
      const approve = m.status !== "approved";
      const patch = approve ? { status: "approved", decided_by: S.session.user.id, decided_by_name: S.me.name, decided_at: new Date().toISOString() } : { status: "pending", decided_by: null, decided_by_name: null, decided_at: null };
      const { error } = await sb.from("members").update(patch).eq("id", m.id); if (error) throw error;
      await addLog(approve ? "approve" : "unapprove", m.id, m.name);
    }
    if (a === "rm") {
      const files = [m.id_doc_path, m.resignation_doc_path].filter(Boolean);
      if (files.length) await sb.storage.from("documents").remove(files);
      if (m.photo_path) await sb.storage.from("photos").remove([m.photo_path]);
      const { error } = await sb.from("members").delete().eq("id", m.id); if (error) throw error;
      await addLog("remove", m.id, m.name);
    }
    await loadAdmin(); await loadPublic(); render();
  } catch (x) { console.error(x); msg.textContent = T("notAllowed"); msg.classList.add("err"); b.disabled = false; }
});
$("aRoster").addEventListener("click", () => rosterPdf($("aMsg")));
$("aXls").addEventListener("click", () => exportXlsx($("aMsg")));

/* Excel export of the whole team (admin) */
let xlsLib = null;
async function exportXlsx(msg) {
  msg.textContent = T("xlsPrep"); msg.className = "msg";
  if (!window.XLSX) { if (!xlsLib) xlsLib = loadScript("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"); await xlsLib; }
  if (!window.XLSX) { xlsLib = null; msg.textContent = T("xlsErr"); msg.className = "msg err"; return; }
  const ok = m => m.status === "approved";
  const list = [...S.members].sort((a, b) => (ok(b) - ok(a)) || (isStaff(a) - isStaff(b)) || (POS.indexOf(a.position) - POS.indexOf(b.position)) || String(a.name).localeCompare(String(b.name)));
  const d = v => v ? new Date(v) : "";
  const rows = list.map(m => [m.ref || "", m.name || "", isStaff(m) ? T("mgmt") : T("xlsPlayer"), subOf(m) || "", memName(m.membership), m.previous_team || "", m.phone || "", m.id_number || "", ok(m) ? T("stOk") : T("pending"), d(m.created_at), ok(m) ? d(m.decided_at) : "", ok(m) ? (m.decided_by_name || "") : "", m.terms_version || "", m.signed_name || ""]);
  const ws = XLSX.utils.aoa_to_sheet([T("xlsH"), ...rows], { cellDates: true, dateNF: "yyyy-mm-dd" });
  for (const k of Object.keys(ws)) { if (k[0] === "!") continue; const c = ws[k]; if (c.t === "d") c.z = "yyyy-mm-dd"; if (/^[GH]\d+$/.test(k)) { c.t = "s"; c.v = String(c.v); } }
  ws["!cols"] = [14, 28, 12, 20, 18, 20, 18, 18, 14, 13, 13, 22, 10, 20].map(w => ({ wch: w }));
  ws["!autofilter"] = { ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: rows.length, c: 13 } }) };
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, T("xlsSheet"));
  wb.Workbook = { Views: [{ RTL: AR() }] };
  const day = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `Ahli-Al-Sifah-team-${day}.xlsx`, { cellDates: true });
  msg.textContent = T("xlsReady"); msg.className = "msg ok";
}

/* on-screen contract viewer (admin) */
async function viewContract(mb) {
  const msg = $("aMsg"); msg.className = "msg";
  const pages = await contractPdf(mb, msg, true); if (!pages) return;
  S.cvId = mb.id;
  $("cvT").textContent = T("cvTitle")(mb.name);
  $("cvPages").innerHTML = pages.map(p => `<img alt="" src="${p.c.toDataURL("image/jpeg", .9)}">`).join("");
  $("cview").hidden = false; document.body.style.overflow = "hidden"; $("cvClose").focus();
}
function closeCv() { $("cview").hidden = true; document.body.style.overflow = ""; }
$("cvClose").addEventListener("click", () => { closeCv(); S.cvId = null; });
$("cvPdf").addEventListener("click", () => { const m = S.members.find(x => x.id === S.cvId); if (m) contractPdf(m, $("aMsg")); });
$("cvEdit").addEventListener("click", () => { const m = S.members.find(x => x.id === S.cvId); closeCv(); if (m) { S.cvBack = m.id; openEdit(m); } });
$("cview").addEventListener("click", e => { if (e.target === $("cview")) { closeCv(); S.cvId = null; } });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("cview").hidden && $("crop").hidden) { closeCv(); S.cvId = null; } });

/* management roles (admin) */
function renderRoles() {
  const list = (S.roles || []).slice().sort((p, q) => (q.active - p.active) || (p.sort - q.sort) || String(p.name_ar).localeCompare(q.name_ar));
  if (!list.length) { $("roleRows").innerHTML = `<div class="empty">${esc(T("roleNone"))}</div>`; return; }
  $("roleRows").innerHTML = list.map(r => { const n = S.members.filter(m => isStaff(m) && m.role === r.key).length;
    return `<div class="row${r.active ? "" : " pendrow"}"><div class="av" style="font-size:16px">${esc(ini(r.name_en || r.key))}</div>
      <div><b>${esc(r.name_ar)}</b>${r.name_en ? ` <span class="meta ltr">${esc(r.name_en)}</span>` : ""}${r.active ? "" : `<span class="tag p">${esc(T("roleHidden"))}</span>`}<div class="meta">${esc(T("roleUsed")(n))}</div></div>
      <div class="acts"><button class="${r.active ? "dan" : "ghost"}" data-role="${esc(r.key)}" data-on="${r.active ? 0 : 1}">${esc(T(r.active ? "roleRemove" : "roleRestore"))}</button></div></div>`; }).join("");
}
$("roleAdd").addEventListener("click", async () => {
  const m = $("roleMsg"); m.className = "msg";
  const ar = $("roleAr").value.trim(), en = $("roleEn").value.trim();
  if (!ar) { m.textContent = T("roleNeed"); m.classList.add("err"); return; }
  if ((S.roles || []).some(r => r.name_ar === ar || (en && (r.name_en || "").toLowerCase() === en.toLowerCase()))) { m.textContent = T("roleExists"); m.classList.add("err"); return; }
  const key = (en ? en.replace(/[^A-Za-z0-9]+/g, " ").trim().split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join("") : "") || ("r" + Date.now().toString(36));
  const b = $("roleAdd"); b.disabled = true;
  try {
    const { error } = await sb.from("roles").insert({ key: (S.roles || []).some(r => r.key === key) ? key + Date.now().toString(36) : key, name_ar: ar, name_en: en || null, sort: 100 + (S.roles || []).length });
    if (error) { m.textContent = T("notAllowed"); m.classList.add("err"); return; }
    await addLog("roleAdd", null, ar);
    $("roleAr").value = ""; $("roleEn").value = ""; m.textContent = T("roleAdded"); m.classList.add("ok");
    await loadPublic(); render();
  } finally { b.disabled = false; }
});
$("roleRows").addEventListener("click", async e => {
  const b = e.target.closest("button[data-role]"); if (!b) return;
  const r = (S.roles || []).find(x => x.key === b.dataset.role); if (!r) return;
  const on = b.dataset.on === "1";
  if (!on && b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = T("sure"); return; }
  b.disabled = true;
  const { error } = await sb.from("roles").update({ active: on }).eq("key", r.key);
  if (error) { $("roleMsg").textContent = T("notAllowed"); $("roleMsg").className = "msg err"; b.disabled = false; return; }
  await addLog(on ? "roleRestore" : "roleRemove", null, r.name_ar);
  await loadPublic(); render();
});

/* edit member details (admin) */
function openEdit(m) {
  S.editId = m.id; const st = isStaff(m);
  $("editTitle").textContent = T("editTitle")(m.name);
  $("ePos").innerHTML = $("fPos").innerHTML; $("eRole").innerHTML = $("fRole").innerHTML;
  if (m.role && ![...$("eRole").options].some(o => o.value === m.role)) $("eRole").insertAdjacentHTML("beforeend", `<option value="${esc(m.role)}">${esc(roleName(m.role))}</option>`);
  $("eName").value = m.name || ""; $("ePos").value = m.position || ""; $("eRole").value = m.role || "";
  $("ePhone").value = m.phone || ""; $("eId").value = m.id_number || ""; $("ePrev").value = m.previous_team || ""; $("eSign").value = (m.signed_name || "").slice(0, 20);
  $("eKind").value = st ? "staff" : "player"; $("eKindNote").textContent = "";
  $("ePosW").hidden = st; $("eRoleW").hidden = !st; $("ePrevW").hidden = m.membership !== "transfer";
  S.ePhotoBlob = null; S.ePhotoSrc = null; $("ePhotoNote").textContent = "";
  if (m.photo_path) $("ePv").innerHTML = imgTag(m); else $("ePv").textContent = T("noPhoto");
  $("ePhotoAdj").hidden = !m.photo_path;
  $("eMsg").textContent = ""; $("editBox").hidden = false;
  $("editBox").scrollIntoView({ behavior: "smooth", block: "center" });
}
$("eKind").addEventListener("change", () => {
  const m = S.members.find(x => x.id === S.editId); if (!m) return;
  const k = $("eKind").value, st = k === "staff";
  $("ePosW").hidden = st; $("eRoleW").hidden = !st;
  $("eKindNote").textContent = k !== (isStaff(m) ? "staff" : "player") ? T("eKindNote")(k) : "";
});
$("eCancel").addEventListener("click", () => { $("editBox").hidden = true; const back = S.cvBack === S.editId && S.editId; S.editId = null; S.ePhotoBlob = null; S.cvBack = null; if (back) { const n = S.members.find(x => x.id === back); if (n) viewContract(n); } });
async function ePickPhoto(src) {
  const blob = await cropPhoto(src), n = $("ePhotoNote");
  if (blob === undefined) { n.textContent = T("photoErr"); return; }
  if (!blob) return;
  S.ePhotoSrc = src; S.ePhotoBlob = blob; setPv($("ePv"), blob); $("ePhotoAdj").hidden = false; n.textContent = T("ePhotoPend");
}
$("ePhotoNew").addEventListener("click", () => $("ePhotoF").click());
$("ePhotoF").addEventListener("change", async e => { const f = e.target.files[0]; e.target.value = ""; if (f) await ePickPhoto(f); });
$("ePhotoAdj").addEventListener("click", async () => {
  let src = S.ePhotoSrc;
  if (!src) { const m = S.members.find(x => x.id === S.editId); if (!m || !m.photo_path) return; try { src = await (await fetch(photoUrl(m.photo_path), { cache: "no-store" })).blob(); } catch (e) { $("ePhotoNote").textContent = T("photoErr"); return; } }
  ePickPhoto(src);
});
$("eSave").addEventListener("click", async () => {
  const m = S.members.find(x => x.id === S.editId), msg = $("eMsg"); msg.className = "msg";
  if (!m) return;
  const kind = $("eKind").value === "staff" ? "staff" : "player", st = kind === "staff", name = $("eName").value.trim(), phone = toLatin($("ePhone").value.trim()), idn = toLatin($("eId").value.trim()), sign = $("eSign").value.trim().slice(0, 20);
  const err = name.length < 2 ? "eName" : (!st && !$("ePos").value) ? "ePos" : (st && !$("eRole").value) ? "eRole" : !/^[+\d][\d\s-]{6,}$/.test(phone) ? "ePhone" : idn.length < 4 ? "eId" : !sign ? "eSignNeed" : (m.membership === "transfer" && !$("ePrev").value.trim()) ? "ePrev" : "";
  if (err) { msg.textContent = T(err); msg.classList.add("err"); return; }
  const patch = { name, phone, id_number: idn, signed_name: sign, position: st ? null : $("ePos").value, role: st ? $("eRole").value : null };
  if (m.membership === "transfer") patch.previous_team = $("ePrev").value.trim();
  if (kind !== m.kind) { patch.kind = kind; patch.terms_version = curV(kind); }
  const b = $("eSave"); b.disabled = true;
  try {
    let newPhoto = null;
    if (S.ePhotoBlob) {
      newPhoto = `${m.id}-${Date.now().toString(36)}.jpg`;
      const up = await sb.storage.from("photos").upload(newPhoto, S.ePhotoBlob, { contentType: "image/jpeg", upsert: false });
      if (up.error) { msg.textContent = T("photoErr"); msg.classList.add("err"); return; }
      patch.photo_path = newPhoto;
    }
    const { error } = await sb.from("members").update(patch).eq("id", m.id);
    if (error) { if (newPhoto) sb.storage.from("photos").remove([newPhoto]); msg.textContent = T(error.code === "23505" ? (/phone/.test(error.message || "") ? "eDupPhone" : "eDupId") : "notAllowed"); msg.classList.add("err"); return; }
    if (newPhoto) { if (m.photo_path && m.photo_path !== newPhoto) sb.storage.from("photos").remove([m.photo_path]); S.ePhotoBlob = null; $("ePhotoNote").textContent = ""; }
    await addLog("edit", m.id, name);
    await loadAdmin(); await loadPublic(); render();
    msg.textContent = T("eSaved"); msg.classList.add("ok");
    const back = S.cvBack === m.id; S.cvBack = null;
    setTimeout(() => { $("editBox").hidden = true; S.editId = null; if (back) { const n = S.members.find(x => x.id === m.id); if (n) viewContract(n); } }, back ? 500 : 1200);
  } finally { b.disabled = false; }
});

/* quick photo adjust from the requests list (works before approval) */
async function saveMemberPhoto(m, blob) {
  const path = `${m.id}-${Date.now().toString(36)}.jpg`;
  const up = await sb.storage.from("photos").upload(path, blob, { contentType: "image/jpeg", upsert: false });
  if (up.error) return false;
  const { error } = await sb.from("members").update({ photo_path: path }).eq("id", m.id);
  if (error) { sb.storage.from("photos").remove([path]); return false; }
  if (m.photo_path && m.photo_path !== path) sb.storage.from("photos").remove([m.photo_path]);
  await addLog("edit", m.id, m.name);
  return true;
}
async function adjustRowPhoto(m, msg) {
  msg.className = "msg"; msg.textContent = "";
  if (!m.photo_path) { msg.textContent = T("phNone"); return; }
  let src; try { src = await (await fetch(photoUrl(m.photo_path), { cache: "no-store" })).blob(); } catch (e) { msg.textContent = T("photoErr"); msg.classList.add("err"); return; }
  const blob = await cropPhoto(src);
  if (blob === undefined) { msg.textContent = T("photoErr"); msg.classList.add("err"); return; }
  if (!blob) return;
  msg.textContent = T("sending");
  if (!(await saveMemberPhoto(m, blob))) { msg.textContent = T("notAllowed"); msg.classList.add("err"); return; }
  await loadAdmin(); await loadPublic(); render();
  msg.textContent = T("phSaved"); msg.classList.add("ok");
}
$("aRows").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".avbtn")) { e.preventDefault(); e.target.click(); } });

/* invite links (admin) */
const invStatus = v => v.revoked ? "invRevoked" : new Date(v.expires_at) <= new Date() ? "invExpired" : (v.max_uses && v.uses >= v.max_uses) ? "invFull" : "invActive";
function renderInvite() {
  const sel = $("invDays"), cur = sel.value || "7";
  sel.innerHTML = ["1","3","7","14","30","c"].map(k => `<option value="${k}">${esc(T("invDays")[k])}</option>`).join("");
  sel.value = cur; $("invDateWrap").hidden = sel.value !== "c";
  const v = S.invites.find(x => x.code === S.invSel);
  $("invShare").hidden = !v;
  if (v) {
    const link = inviteLink(v.code), d = fmtDT(v.expires_at);
    $("invLink").value = link; $("invExpTxt").textContent = T("invExpires")(d);
    if (!$("invMsg").dataset.edited || $("invMsg").dataset.code !== v.code + LANG) { $("invMsg").value = T("invMsg")(link, d); $("invMsg").dataset.code = v.code + LANG; $("invMsg").dataset.edited = ""; S.msgOk = false; }
    setShare();
  }
  if (!S.invites.length) { $("invRows").innerHTML = `<div class="empty">${esc(T("invNone"))}</div>`; return; }
  $("invRows").innerHTML = S.invites.map(v => {
    const st = invStatus(v), act = st === "invActive";
    return `<div class="row${act ? "" : " pendrow"}"><div class="av" style="font-size:14px">${act ? "✓" : "✕"}</div>
      <div><b class="ltr">${esc(v.code)}</b><span class="tag${act ? "" : " p"}">${esc(T(st))}</span>${v.note ? ` <span class="tag s">${esc(v.note)}</span>` : ""}
      <div class="meta">${esc((st === "invExpired" ? T("invExpiredOn") : T("invExpires"))(fmtDT(v.expires_at)))} · ${esc(T("invUses")(v.uses || 0, v.max_uses))}${v.created_by_name ? " · " + esc(v.created_by_name) : ""}</div></div>
      <div class="acts">${act ? `<button data-inv="share" data-c="${esc(v.code)}">${esc(T("invShareBtn"))}</button><button class="ghost" data-inv="revoke" data-c="${esc(v.code)}">${esc(T("invRevoke"))}</button>` : ""}<button class="dan" data-inv="del" data-c="${esc(v.code)}">${esc(T("invDelete"))}</button></div></div>`;
  }).join("");
}
function setShare() {
  const m = $("invMsg").value, ok = !!S.msgOk;
  for (const a of [$("waBtn"), $("mailBtn")]) { a.classList.toggle("off", !ok); a.setAttribute("aria-disabled", ok ? "false" : "true"); a.tabIndex = ok ? 0 : -1; }
  $("cpMsg").disabled = !ok;
  if (ok) { $("waBtn").href = "https://wa.me/?text=" + encodeURIComponent(m); $("mailBtn").href = "mailto:?subject=" + encodeURIComponent(T("club")) + "&body=" + encodeURIComponent(m); }
  else { $("waBtn").removeAttribute("href"); $("mailBtn").removeAttribute("href"); }
  $("invMsg").readOnly = ok;
  $("msgOkBtn").textContent = T(ok ? "editMsg" : "confirmMsg"); $("msgOkBtn").className = ok ? "ghost" : "";
  const h = $("msgState"); if (!h.classList.contains("err") || ok) { h.textContent = T(ok ? "msgConfirmed" : "msgNeedConfirm"); h.className = "msg" + (ok ? " ok" : ""); }
}
$("msgOkBtn").addEventListener("click", () => {
  const h = $("msgState");
  if (S.msgOk) { S.msgOk = false; setShare(); $("invMsg").focus(); return; }
  if (!$("invMsg").value.includes($("invLink").value)) { h.textContent = T("msgNoLink"); h.className = "msg err"; return; }
  h.className = "msg"; S.msgOk = true; setShare();
});
for (const id of ["waBtn", "mailBtn"]) $(id).addEventListener("click", e => { if (!S.msgOk) { e.preventDefault(); const h = $("msgState"); h.textContent = T("msgNeedConfirm"); h.className = "msg err"; } });
$("invDays").addEventListener("change", () => { $("invDateWrap").hidden = $("invDays").value !== "c"; });
$("invMsg").addEventListener("input", () => { $("invMsg").dataset.edited = "1"; S.msgOk = false; $("msgState").className = "msg"; setShare(); });
$("cpLink").addEventListener("click", e => { $("invLink").select(); copy($("invLink").value, e.currentTarget, $("aMsg")); });
$("cpMsg").addEventListener("click", e => copy($("invMsg").value, e.currentTarget, $("aMsg")));
function newCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", b = crypto.getRandomValues(new Uint8Array(10)); return [...b].map(v => A[v % A.length]).join(""); }
$("invCreate").addEventListener("click", async () => {
  const m = $("invMsgOk"); m.className = "msg"; m.textContent = "";
  let exp;
  if ($("invDays").value === "c") { exp = new Date($("invDate").value); if (!$("invDate").value || isNaN(exp) || exp <= new Date()) { m.textContent = T("invBadDate"); m.classList.add("err"); return; } }
  else exp = new Date(Date.now() + (+$("invDays").value) * 86400000);
  const max = parseInt($("invMax").value, 10), note = $("invNote").value.trim(), code = newCode(), b = $("invCreate");
  b.disabled = true;
  try {
    const { error } = await sb.from("invites").insert({ code, expires_at: exp.toISOString(), max_uses: max > 0 ? max : null, note: note || null, created_by_name: S.me.name });
    if (error) throw error;
    await addLog("invite", null, code);
    S.invSel = code; S.msgOk = false; $("invMsg").dataset.edited = ""; $("invMax").value = ""; $("invNote").value = "";
    m.textContent = T("invCreated"); m.classList.add("ok");
    await loadAdmin(); render();
    $("invShare").scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (e) { console.error(e); m.textContent = T("notAllowed"); m.classList.add("err"); }
  b.disabled = false;
});
$("invRows").addEventListener("click", async e => {
  const b = e.target.closest("button[data-inv]"); if (!b) return;
  const code = b.dataset.c;
  if (b.dataset.inv === "share") { S.invSel = code; S.msgOk = false; $("invMsg").dataset.edited = ""; renderInvite(); $("invShare").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
  const del = b.dataset.inv === "del";
  if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = del ? T("invDelSure") : T("sure").replace(/remove|للحذف/i, m => m); setTimeout(() => { if (b.isConnected && !b.disabled) { b.dataset.sure = ""; b.textContent = T(del ? "invDelete" : "invRevoke"); } }, 4000); return; }
  b.disabled = true;
  const { error } = del ? await sb.from("invites").delete().eq("code", code) : await sb.from("invites").update({ revoked: true }).eq("code", code);
  if (error) { $("aMsg").textContent = T("notAllowed"); $("aMsg").className = "msg err"; b.disabled = false; return; }
  await addLog(del ? "delinv" : "revoke", null, code);
  if (del) { $("invMsgOk").textContent = T("invDeleted"); $("invMsgOk").className = "msg ok"; }
  if (S.invSel === code) S.invSel = null;
  await loadAdmin(); render();
});

/* contract editor (owner) */
const toText = arr => (arr || []).map(t => t[0] ? t[0] + ": " + t[1] : t[1]).join("\n");
const parseTerms = txt => txt.split(/\n+/).map(l => l.replace(/^\s*[\d٠-٩]+\s*[-.)]\s*/, "").trim()).filter(Boolean)
  .map(l => { const m = l.match(/^([^:：]{1,60})[:：]\s*(.+)$/); return m ? { t: m[1].trim(), b: m[2].trim() } : { t: "", b: l }; });
function renderEditor(force) {
  if (!S.me.owner) return;
  const k = S.edKind, v = curV(k), c = getContract(k, v);
  $("edKind").innerHTML = [["player", "kPlayer"], ["staff", "kMgmt"]].map(([x, l]) => `<button type="button" data-k="${x}" class="${k === x ? "on" : ""}">${esc(T(l))}</button>`).join("");
  $("edCur").innerHTML = `<span class="state ok">${esc(T("edCurrent")(v, c.at ? fmtD(c.at) : ""))}</span>`;
  const key = k + ":" + v;
  if (force || S.edKey !== key) {
    S.edKey = key;
    $("edPEn").value = c.pledge ? (c.pledge.en || "") : ""; $("edPAr").value = c.pledge ? (c.pledge.ar || "") : "";
    $("edTEn").value = toText(c.terms.en); $("edTAr").value = toText(c.terms.ar);
  }
}
$("edKind").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (!b) return; S.edKind = b.dataset.k; $("edMsg").textContent = ""; renderEditor(true); });
$("edReset").addEventListener("click", () => { $("edMsg").textContent = ""; renderEditor(true); });
$("edSave").addEventListener("click", async () => {
  const m = $("edMsg"); m.className = "msg";
  if (!S.me.owner) { m.textContent = T("edOwner"); m.classList.add("err"); return; }
  const en = parseTerms($("edTEn").value), ar = parseTerms($("edTAr").value);
  if (!en.length && !ar.length) { m.textContent = T("edNeed"); m.classList.add("err"); return; }
  const k = S.edKind, v = curV(k) + 1, b = $("edSave"); b.disabled = true;
  try {
    const { error } = await sb.from("contracts").insert({ kind: k, version: v, pledge: { en: $("edPEn").value.trim(), ar: $("edPAr").value.trim() }, terms: { en, ar }, created_by_name: S.me.name });
    if (error) throw error;
    await addLog("terms", null, `${k}:${v}`);
    await loadPublic(); await loadAdmin(); S.edKey = "";
    m.textContent = T("edSaved")(v); m.classList.add("ok"); render();
  } catch (e) { console.error(e); m.textContent = T("edOwner"); m.classList.add("err"); }
  b.disabled = false;
});

/* admins (owner) */
function renderAdmins() {
  if (!S.me.owner) return;
  $("admRows").innerHTML = S.admins.map(a => { const u = shortUser(a.email); return `<div class="row"><div class="av">${esc(ini(a.name || u))}</div><div><b>${esc(a.name || u)}</b>${a.is_owner ? `<span class="tag">${esc(T("owner"))}</span>` : ""}<div class="meta ltr">${esc(u)}</div></div><div class="acts">${a.is_owner ? "" : `<button class="dan" data-u="${esc(a.user_id)}" data-n="${esc(a.name || u)}">${esc(T("remove"))}</button>`}</div></div>`; }).join("");
}
/* owner creates a sign-in account for a new admin or booking staff member (public sign-ups stay closed) */
async function createAccount(role, u, name, pw, m) {
  if (!strongPw(pw)) { m.textContent = T("pwShort"); m.classList.add("err"); return false; }
  const { data, error } = await sb.functions.invoke("create-user", { body: { role, username: u, name, password: pw } });
  if (error || !data) { m.textContent = T("cuErr"); m.classList.add("err"); return false; }
  if (data.error) { m.textContent = T(data.error === "taken" ? "cuTaken" : data.error === "password" ? "pwShort" : data.error === "username" ? "lNeed" : data.error === "owner" ? "notAllowed" : "cuErr"); m.classList.add("err"); return false; }
  return true;
}
$("nAdd").addEventListener("click", async () => {
  const m = $("nMsg"); m.className = "msg";
  const u = $("nEmail").value.trim().toLowerCase(), name = $("nName").value.trim();
  if (!(userOk(u) || u.includes("@"))) { m.textContent = T("lNeed"); m.classList.add("err"); return; }
  const email = toLogin(u), pw = $("nPass").value;
  if (pw && !u.includes("@")) {
    if (!(await createAccount("admin", u, name, pw, m))) return;
    await addLog("addAdmin", null, name || u);
    $("nEmail").value = ""; $("nName").value = ""; $("nPass").value = ""; m.textContent = T("cuMade")(u); m.classList.add("ok");
    await loadAdmin(); render(); return;
  }
  const { data, error } = await sb.rpc("add_admin", { p_email: email, p_name: name });
  if (error) { m.textContent = T("notAllowed"); m.classList.add("err"); return; }
  if (!data) { m.textContent = T("cuNeedPw"); m.classList.add("err"); $("nPass").focus(); return; }
  await addLog("addAdmin", null, name || u);
  $("nEmail").value = ""; $("nName").value = ""; m.textContent = T("admAdded"); m.classList.add("ok");
  await loadAdmin(); render();
});
$("admRows").addEventListener("click", async e => {
  const b = e.target.closest("button[data-u]"); if (!b) return;
  if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = T("sure"); return; }
  const { error } = await sb.from("admins").delete().eq("user_id", b.dataset.u);
  if (error) { $("nMsg").textContent = T("notAllowed"); $("nMsg").className = "msg err"; return; }
  await addLog("rmAdmin", null, b.dataset.n); await loadAdmin(); render();
});

/* activity */
function renderLog() {
  if (!S.logs.length) { $("logRows").innerHTML = `<div class="empty">${esc(T("logEmpty"))}</div>`; return; }
  const ic = { fsAdd: ["★", "a"], fsRm: ["☆", "a"], bkOk: ["✓", ""], bkNo: ["✕", "x"], bkCancel: ["⊘", "x"], bkAdd: ["＋", "t"], bkSet: ["⚙", "a"], bkBlock: ["⛔", "x"], bkUnblock: ["↺", "a"], roleAdd: ["＋", "t"], roleRemove: ["−", "x"], roleRestore: ["↺", "a"], edit: ["✎", "a"], invite: ["＋", "t"], revoke: ["⊘", "x"], delinv: ["🗑", "x"], approve: ["✓", ""], unapprove: ["↺", "a"], remove: ["✕", "x"], addAdmin: ["★", "a"], rmAdmin: ["☆", "a"], terms: ["§", "t"] };
  $("logRows").innerHTML = S.logs.map(l => {
    const f = T("log")[l.type]; if (!f) return "";
    let tgt = l.target_name || "—";
    if (l.type === "terms") { const [k, v] = String(l.target_name || "").split(":"); tgt = T("cVer")(T(k === "staff" ? "kMgmt" : "kPlayer"), v); }
    const [g, c] = ic[l.type] || ["•", ""];
    return `<div class="lg"><div class="ic ${c}">${g}</div><div>${esc(f(l.by_name || T("someone"), tgt))}</div><time>${esc(fmtDT(l.at))}</time></div>`;
  }).join("");
}

function render() { fillRoleSelect(); renderHero(); renderRoster(); renderJoin(); renderCheck(); renderField(); renderAdmin(); if (stKey) status(stKey); show(); }

/* ---------- PDF (drawn on canvas so Arabic renders correctly; mirrors for Arabic) ---------- */
const PW = 1240, PH = 1754, M = 90;
const FB = () => AR() ? "Tajawal,Barlow,sans-serif" : "Barlow,Tajawal,sans-serif";
const FH = () => AR() ? "Tajawal,sans-serif" : "'Barlow Condensed',Tajawal,sans-serif";
const X = (x, w = 0) => AR() ? PW - x - w : x;
let LOGO = null;
async function loadLogo() { if (LOGO) return LOGO; try { LOGO = await createImageBitmap(await (await fetch("logo.png")).blob()); } catch (e) { LOGO = null; } return LOGO; }
async function photoBM(m) { if (!m || !m.photo_path) return null; try { return await createImageBitmap(await (await fetch(photoUrl(m.photo_path))).blob()); } catch (e) { return null; } }
function page() {
  const c = document.createElement("canvas"); c.width = PW; c.height = PH; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, PW, PH);
  if (LOGO) { const h = 820, w = h * LOGO.width / LOGO.height; x.save(); x.globalAlpha = .06; x.drawImage(LOGO, (PW - w) / 2, (PH - h) / 2 + 90, w, h); x.restore(); }
  x.textBaseline = "alphabetic"; return { c, x };
}
function txt(x, t, lx, Y, font, col, ltr) {
  t = String(t); x.font = font; x.fillStyle = col || "#0a1c11";
  x.direction = !ltr && (AR() || /[؀-ۿ]/.test(t)) ? "rtl" : "ltr";
  if (AR()) { x.textAlign = "right"; x.fillText(t, PW - lx, Y); } else { x.textAlign = "left"; x.fillText(t, lx, Y); }
  x.direction = "ltr"; x.textAlign = "left";
}
function lines(x, t, w, font) { x.font = font; const out = []; let line = ""; for (const wd of t.split(" ")) { const tt = line ? line + " " + wd : wd; if (x.measureText(tt).width > w && line) { out.push(line); line = wd; } else line = tt; } if (line) out.push(line); return out; }
function head(x, title) {
  const g = x.createLinearGradient(0, 0, PW, 240); g.addColorStop(0, "#0b7a3e"); g.addColorStop(1, "#03170c"); x.fillStyle = g; x.fillRect(0, 0, PW, 240);
  x.strokeStyle = "rgba(255,255,255,.08)"; x.lineWidth = 3; x.beginPath(); x.arc(PW / 2, 120, 90, 0, Math.PI * 2); x.moveTo(PW / 2, 0); x.lineTo(PW / 2, 240); x.stroke();
  x.fillStyle = "#ffcf3a"; x.fillRect(0, 240, PW, 8);
  if (LOGO) { const h = 200, w = h * LOGO.width / LOGO.height; x.drawImage(LOGO, X(PW - M - w, w), 20, w, h); }
  txt(x, T("pClubName"), M, 118, `800 ${AR() ? 54 : 58}px ${FH()}`, "#fff");
  txt(x, title, M, 178, `500 30px ${FB()}`, "#d9f0e0");
}
function foot(x, n, of) { x.fillStyle = "#e3ece5"; x.fillRect(M, PH - 90, PW - 2 * M, 2); txt(x, T("pFoot")(n, of), M, PH - 50, `400 20px ${FB()}`, "#6b8574"); }
function cover(x, bm, lx, Y, W, H) { const px = X(lx, W); if (!bm) { x.fillStyle = "#0b7a3e"; x.fillRect(px, Y, W, H); return; } const r = Math.max(W / bm.width, H / bm.height); x.save(); x.beginPath(); x.rect(px, Y, W, H); x.clip(); x.drawImage(bm, px + (W - bm.width * r) / 2, Y + (H - bm.height * r) / 2, bm.width * r, bm.height * r); x.restore(); }
let pdfLib = null;
let SIG = null, STAMP = null, assetsP = null;
/* third-party libraries are pinned by hash: a tampered copy will not run */
const SRI = {
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js": "sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk",
  "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js": "sha384-vtjasyidUo0kW94K5MXDXntzOJpQgBKXmE7e2Ga4LG0skTTLeBi97eFAXsqewJjw"
};
const loadScript = src => new Promise(res => { const s = document.createElement("script"); s.src = src; if (SRI[src]) { s.integrity = SRI[src]; s.crossOrigin = "anonymous"; } s.onload = s.onerror = () => res(); document.head.appendChild(s); });
async function bm(src) { try { return await createImageBitmap(await (await fetch(src)).blob()); } catch (e) { return null; } }
function loadAssets() {
  if (!assetsP) assetsP = (window.AAS_ASSETS ? Promise.resolve() : loadScript("assets.js?v=1")).then(async () => {
    const x = window.AAS_ASSETS || {}; [SIG, STAMP] = await Promise.all([x.signature ? bm(x.signature) : null, x.stamp ? bm(x.stamp) : null]);
  });
  return assetsP;
}
function ensurePdf() {
  loadAssets();
  if (window.jspdf) return loadAssets();
  if (!pdfLib) pdfLib = loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
  return Promise.all([pdfLib, loadAssets()]);
}
function toPdf(pages, filename, m) {
  if (!window.jspdf) { m.textContent = T("pdfLib"); m.className = "msg err"; return; }
  const d = new window.jspdf.jsPDF({ unit: "pt", format: "a4" });
  pages.forEach((p, i) => { if (i) d.addPage(); d.addImage(p.c.toDataURL("image/jpeg", .92), "JPEG", 0, 0, 595.28, 841.89); });
  d.save(filename); m.textContent = T("pdfReady"); m.className = "msg ok";
}
async function contractPdf(mb, m, view) {
  if (!mb) return;
  m.textContent = T("preparing"); m.className = "msg";
  await Promise.all([document.fonts.ready, loadLogo(), ensurePdf()]);
  const st = isStaff(mb), C = contractOf(mb), plT = pledgeL(C), tl = termsL(C), title = T(st ? "cTitleS" : "cTitleP");
  const bm = await photoBM(mb), pages = []; let P = page(), x = P.x; pages.push(P);
  head(x, title);
  cover(x, bm, M, 290, 200, 236); x.strokeStyle = "#ffcf3a"; x.lineWidth = 6; x.strokeRect(X(M, 200), 290, 200, 236);
  const okd = mb.status === "approved";
  const rows = [["pName", mb.name], [st ? "pRole" : "pPos", subOf(mb)], ["pContact", mb.phone || "—", 1], ["pId", mb.id_number || "—", 1], okd ? ["pAppr", fmtD(mb.decided_at)] : ["pReg", fmtD(mb.created_at)], ["pStatus", okd ? T("pApproved") : T("pPending")]];
  rows.forEach((r, i) => { const Y = 318 + i * 40; txt(x, T(r[0]), 380, Y, `600 19px ${FB()}`, "#6b8574"); txt(x, r[1] || "—", 600, Y, `600 25px ${FB()}`, null, r[2]); });
  const BF = `400 21px ${FB()}`, LH = AR() ? 31 : 27, W = PW - 2 * M, BOT = PH - 94;
  let y = 580;
  const need = h => { if (y + h > BOT) { P = page(); x = P.x; pages.push(P); head(x, title); y = 310; } };
  if (plT) {
    const pl = lines(x, plT, W - 40, `500 22px ${FB()}`);
    x.fillStyle = "#eef6f0"; x.fillRect(M, y - 34, W, pl.length * LH + 30); x.fillStyle = "#0b7a3e"; x.fillRect(X(M, 6), y - 34, 6, pl.length * LH + 30);
    pl.forEach((l, i) => txt(x, l, M + 24, y + i * LH, `500 22px ${FB()}`, "#04301a")); y += pl.length * LH + 36;
  }
  need(60); txt(x, T(st ? "termsAddS" : "termsAddP"), M, y, `800 34px ${FH()}`, "#0b7a3e"); y += 46;
  tl.forEach((t, i) => { const ls = lines(x, termLine(t, i), W, BF); need(ls.length * LH + 4); ls.forEach(l => { txt(x, l, M, y, BF); y += LH; }); y += 4; });
  y += 6; need(196);
  x.fillStyle = "#f3f7f2"; x.fillRect(M, y, W, 194);
  x.fillStyle = "#dce7df"; x.fillRect(PW / 2 - 1, y + 18, 2, 158);
  txt(x, T(st ? "pSig" : "pSigP"), M + 30, y + 45, `600 20px ${FB()}`, "#6b8574");
  txt(x, String(mb.signed_name || "").slice(0, 20), M + 30, y + 100, `italic 600 40px ${FB()}`, "#04301a");
  txt(x, T("pSigned") + fmtD(mb.signed_at), M + 30, y + 152, `400 22px ${FB()}`);
  txt(x, T("pClub"), PW / 2 + 40, y + 45, `600 20px ${FB()}`, "#6b8574");
  if (okd) {
    const ST = STAMP || LOGO;
    if (ST) { const sh = 168, sw = sh * ST.width / ST.height, sx = X(PW - M - sw - 18, sw), sy = y + 14; x.save(); x.globalAlpha = STAMP ? .9 : .55; x.translate(sx + sw / 2, sy + sh / 2); x.rotate(-0.16); x.drawImage(ST, -sw / 2, -sh / 2, sw, sh); x.restore(); }
    if (SIG) { const gh = 76, gw = gh * SIG.width / SIG.height; x.drawImage(SIG, X(PW / 2 + 36, gw), y + 58, gw, gh); }
    txt(x, T("presName"), PW / 2 + 40, y + 154, `700 25px ${FB()}`, "#04301a");
    txt(x, `${T("presTitle")} · ${T("pApprOn")(fmtD(mb.decided_at))}`, PW / 2 + 40, y + 182, `500 19px ${FB()}`, "#0b7a3e");
  } else {
    txt(x, T("pPending"), PW / 2 + 40, y + 100, `600 26px ${FB()}`, "#9a6b00");
    txt(x, T("pDateLine"), PW / 2 + 40, y + 152, `400 22px ${FB()}`);
  }
  pages.forEach((Q, i) => foot(Q.x, i + 1, pages.length));
  if (view) { m.textContent = ""; return pages; }
  toPdf(pages, `Ahli-Al-Sifah-${st ? "management" : "player"}-contract${AR() ? "-AR" : ""}-${String(mb.name || "member").replace(/[^\w؀-ۿ]+/g, "-")}.pdf`, m);
}
async function rosterPdf(m) {
  const list = S.members.filter(x => x.status === "approved");
  if (!list.length) { m.textContent = T("needApproved"); m.className = "msg err"; return; }
  m.textContent = T("preparing"); m.className = "msg"; await Promise.all([document.fonts.ready, loadLogo(), ensurePdf()]);
  const by = f => list.filter(f).sort((a, b) => (POS.indexOf(a.position) - POS.indexOf(b.position)) || String(a.name).localeCompare(b.name));
  const seq = [["pMgmtSec", by(isStaff)], ["pPlayersSec", by(x => !isStaff(x))]].filter(s => s[1].length);
  const pages = [], title = T("pRoster")(list.length, fmtD(Date.now()));
  let P = null, x = null, y = 0;
  const np = () => { P = page(); x = P.x; pages.push(P); head(x, title); y = 310; const lab = `600 20px ${FB()}`; txt(x, T("pMember"), M + 130, y, lab, "#6b8574"); txt(x, T("pPosRole"), 640, y, lab, "#6b8574"); txt(x, T("pContact"), 920, y, lab, "#6b8574"); y += 24; };
  np();
  for (const [sec, ms] of seq) {
    if (y + 190 > PH - 120) np();
    txt(x, T(sec), M, y + 40, `800 30px ${FH()}`, "#0b7a3e"); y += 60;
    for (const mb of ms) {
      if (y + 132 > PH - 120) np();
      cover(x, await photoBM(mb), M, y, 96, 120);
      txt(x, mb.name || "", M + 130, y + 70, `600 30px ${FB()}`);
      txt(x, subOf(mb), 640, y + 70, `500 26px ${FB()}`);
      txt(x, mb.phone || "—", 920, y + 70, `500 26px ${FB()}`, null, 1);
      y += 132; x.fillStyle = "#dce7df"; x.fillRect(M, y - 6, PW - 2 * M, 2);
    }
  }
  pages.forEach((Q, i) => foot(Q.x, i + 1, pages.length));
  toPdf(pages, `Ahli-Al-Sifah-team-roster${AR() ? "-AR" : ""}.pdf`, m);
}

/* ---------- data ---------- */
async function loadPublic() {
  const [sq, ct, rl] = await Promise.all([
    S.me.admin ? sb.from("public_squad").select("*") : Promise.resolve({ data: [], error: null }),
    sb.from("contracts").select("*").order("version"),
    sb.from("roles").select("*")
  ]);
  if (rl && !rl.error && rl.data) S.roles = rl.data;
  if (sq.error) { if (!S.squad.length) status("loadErr"); } else { S.squad = sq.data || []; if (stKey === "loadErr") status(""); }
  if (!ct.error) S.contracts = ct.data || [];
  await signPhotos(S.squad);
  try { localStorage.setItem("aas-cache", JSON.stringify({ contracts: S.contracts, roles: S.roles })); } catch (e) {}
}
async function checkInvite() {
  if (!S.invite) { S.inviteInfo = null; return; }
  const { data } = await sb.rpc("check_invite", { p_code: S.invite });
  S.inviteInfo = data || { valid: false };
  try { if (S.inviteInfo.valid) localStorage.setItem("aas-invite", S.invite); else if (localStorage.getItem("aas-invite") === S.invite) localStorage.removeItem("aas-invite"); } catch (e) {}
}
/* ---------- field booking (public) ---------- */
const MCT = () => {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Muscat", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const g = t => (p.find(x => x.type === t) || {}).value;
  const hour = +g("hour") % 24;
  return { day: `${g("year")}-${g("month")}-${g("day")}`, hour, min: hour * 60 + (+g("minute") || 0) };
};
const addDays = (s, n) => new Date(Date.parse(s + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const LOC = () => AR() ? "ar-OM" : "en-GB";
const fmtM = m => new Date(Date.UTC(2000, 0, 1, Math.floor(m / 60) % 24, m % 60)).toLocaleTimeString(LOC(), { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "UTC" });
const fmtH = h => fmtM(h * 60);
const fmtDay = (s, long) => new Date(s + "T00:00:00Z").toLocaleDateString(LOC(), long ? { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" } : { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const money = v => (+v || 0).toLocaleString(LOC(), { minimumFractionDigits: 0, maximumFractionDigits: 3 });
const slotPrice = m => { const f = S.fs; return f ? +(m >= f.night_from * 60 ? f.night_price : f.day_price) / 2 : 0; };
const runPrice = (m, d) => { let t = 0; for (let x = m; x < m + d; x += 30) t += slotPrice(x); return t; };
const bS = b => b.start_min != null ? b.start_min : (b.start_hour || 0) * 60;
const bD = b => b.dur_min != null ? b.dur_min : (b.hours || 1) * 60;
const span = b => `${fmtM(bS(b))} – ${fmtM(bS(b) + bD(b))}`;
const DURS = [60, 90, 120];
S.fs = null; S.busy = []; S.fDay = null; S.fMonth = null; S.fFrom = null; S.fDur = 60; S.bkDone = null; S.bks = []; S.blocks = []; S.fstaff = [];

async function loadField() {
  if (!sb) return;
  const t = MCT();
  const { data: s } = await sb.from("field_settings").select("*").eq("id", 1).maybeSingle();
  S.fs = s || null; if (!S.fs) return;
  const { data: b } = await sb.rpc("field_busy", { p_from: t.day, p_to: addDays(t.day, S.fs.days_ahead) });
  S.busy = Array.isArray(b) ? b : [];
}
const dayBusy = day => S.busy.filter(b => b.day === day);
/* state of a start time: "ok", "req" (someone else asked), or null (not possible) */
function startState(day, m, dur) {
  const t = MCT(), fs = S.fs;
  if (m < fs.open_hour * 60 || m + dur > fs.close_hour * 60) return null;
  if (day < t.day || (day === t.day && m < t.min)) return null;
  let st = "ok";
  for (const b of dayBusy(day)) if (b.s < m + dur && m < b.s + b.d) { if (b.kind === "pending") st = "req"; else return null; }
  return st;
}
const startsFor = (day, dur) => { const out = []; if (!S.fs) return out; for (let m = S.fs.open_hour * 60; m + dur <= S.fs.close_hour * 60; m += 30) { const st = startState(day, m, dur); if (st) out.push([m, st]); } return out; };
const inRange = day => { const t = MCT(); return day >= t.day && day <= addDays(t.day, S.fs.days_ahead); };

function renderField() {
  const fs = S.fs;
  $("fPrice").innerHTML = fs ? (+fs.day_price === +fs.night_price
      ? `<span>${esc(T("fPer")(money(fs.day_price), fs.currency))}</span>`
      : `<span>☀ ${esc(T("fDayP"))}: ${esc(T("fPer")(money(fs.day_price), fs.currency))}</span><span>☾ ${esc(T("fNightP"))} (${esc(T("fFrom")(fmtH(fs.night_from)))}): ${esc(T("fPer")(money(fs.night_price), fs.currency))}</span>`) : "";
  $("fNote").hidden = !(fs && fs.note); $("fNote").textContent = fs && fs.note ? fs.note : "";
  const open = !!(fs && fs.is_open);
  $("fClosedMsg").hidden = !fs || open; $("fClosedMsg").textContent = T("fClosed");
  $("fCal").hidden = !open || !!S.bkDone; $("fDone").hidden = !S.bkDone;
  if (S.bkDone) {
    const d = S.bkDone;
    $("fDoneCode").textContent = d.ref;
    $("fDoneSum").textContent = `${fmtDay(d.day, true)} · ${span(d)} · ${T("fTotal")(money(d.price), fs ? fs.currency : "")}`;
    $("bWa").hidden = !(fs && fs.wa_number);
    if (fs && fs.wa_number) $("bWa").href = waLink(fs.wa_number, T("bWaMsg")(d.ref, `${fmtDay(d.day, true)} · ${span(d)}`, d.name));
    return;
  }
  if (!open) return;
  const t = MCT();
  if (S.fDay && !inRange(S.fDay)) { S.fDay = null; S.fFrom = null; }
  if (!S.fMonth) S.fMonth = (S.fDay || t.day).slice(0, 7);
  /* month grid (week starts on Sunday) */
  const [y, mo] = S.fMonth.split("-").map(Number), first = new Date(Date.UTC(y, mo - 1, 1)), days = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const minM = t.day.slice(0, 7), maxM = addDays(t.day, fs.days_ahead).slice(0, 7);
  $("fMonth").textContent = first.toLocaleDateString(LOC(), { month: "long", year: "numeric", timeZone: "UTC" });
  $("fMPrev").disabled = S.fMonth <= minM; $("fMNext").disabled = S.fMonth >= maxM;
  $("fMPrev").textContent = AR() ? "›" : "‹"; $("fMNext").textContent = AR() ? "‹" : "›";
  $("fWk").innerHTML = [0, 1, 2, 3, 4, 5, 6].map(i => `<span>${esc(new Date(Date.UTC(2023, 0, 1 + i)).toLocaleDateString(LOC(), { weekday: "short", timeZone: "UTC" }))}</span>`).join("");
  let cells = ""; for (let i = 0; i < first.getUTCDay(); i++) cells += `<span></span>`;
  for (let d = 1; d <= days; d++) {
    const ds = `${S.fMonth}-${String(d).padStart(2, "0")}`, ok = inRange(ds);
    const free = ok && startsFor(ds, 60).length > 0, booked = dayBusy(ds).some(b => b.kind === "confirmed");
    const cls = [ds === S.fDay ? "on" : "", ds === t.day ? "today" : "", ok && !free ? "full" : "", booked ? "dot" : ""].join(" ");
    cells += `<button type="button" class="${cls}" data-day="${ds}" ${ok && free ? "" : "disabled"} aria-pressed="${ds === S.fDay}">${esc(new Date(Date.UTC(y, mo - 1, d)).toLocaleDateString(LOC(), { day: "numeric", timeZone: "UTC" }))}</button>`;
  }
  $("fGrid").innerHTML = cells;
  /* chosen day: duration, from, to */
  $("fPick").hidden = !S.fDay; $("fPickHint").hidden = !!S.fDay;
  if (!S.fDay) return;
  $("fSel").textContent = fmtDay(S.fDay, true);
  const busy = dayBusy(S.fDay).filter(b => b.kind !== "pending").sort((a, b) => a.s - b.s);
  $("fBusy").innerHTML = busy.length ? `<b>${esc(T("fDayBusy"))}</b> ${busy.map(b => `<span>${esc(fmtM(b.s))} – ${esc(fmtM(b.s + b.d))}</span>`).join("")}` : `<span class="ok">${esc(T("fDayFree"))}</span>`;
  if (!DURS.includes(S.fDur)) S.fDur = 60;
  $("fDurS").innerHTML = DURS.map(d => `<option value="${d}"${d === S.fDur ? " selected" : ""}>${esc(T("fDurTxt")(d))}</option>`).join("");
  const starts = startsFor(S.fDay, S.fDur);
  if (S.fFrom != null && !starts.some(([m]) => m === S.fFrom)) S.fFrom = null;
  if (S.fFrom == null && starts.length) S.fFrom = starts[0][0];
  $("fFrom").innerHTML = starts.map(([m, st]) => `<option value="${m}"${m === S.fFrom ? " selected" : ""}>${esc(fmtM(m))}${st === "req" ? ` (${esc(T("fReqTag"))})` : ""}</option>`).join("");
  $("fFrom").disabled = !starts.length;
  $("fNoTimes").hidden = !!starts.length; $("fNoTimes").textContent = T("fNoTimes");
  $("fBook").hidden = !starts.length;
  if (!starts.length) return;
  $("fTo").textContent = fmtM(S.fFrom + S.fDur);
  $("fReq").hidden = startState(S.fDay, S.fFrom, S.fDur) !== "req"; $("fReq").textContent = T("fReqNote");
  $("fTotal").textContent = `${T("fTotal")(money(runPrice(S.fFrom, S.fDur)), fs.currency)} · ${T("fPayNote")}`;
}
$("fGrid").addEventListener("click", e => { const b = e.target.closest("[data-day]"); if (!b || b.disabled) return; S.fDay = b.dataset.day; S.fFrom = null; $("bMsg").textContent = ""; renderField(); if (innerWidth < 760) $("fPick").scrollIntoView({ behavior: "smooth", block: "start" }); });
$("fMPrev").addEventListener("click", () => { const [y, m] = S.fMonth.split("-").map(Number); S.fMonth = new Date(Date.UTC(y, m - 2, 1)).toISOString().slice(0, 7); renderField(); });
$("fMNext").addEventListener("click", () => { const [y, m] = S.fMonth.split("-").map(Number); S.fMonth = new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 7); renderField(); });
$("fDurS").addEventListener("change", () => { S.fDur = +$("fDurS").value; renderField(); });
$("fFrom").addEventListener("change", () => { S.fFrom = +$("fFrom").value; renderField(); });
$("bCancel").addEventListener("click", () => { S.fDay = null; S.fFrom = null; $("bMsg").textContent = ""; renderField(); });
$("bSend").addEventListener("click", async () => {
  const m = $("bMsg"); m.className = "msg";
  const name = $("bName").value.trim(), phone = toLatin($("bPhone").value.trim());
  if (name.length < 2 || !/^[+\d][\d\s-]{6,}$/.test(phone)) { m.textContent = T("bNeed"); m.classList.add("err"); return; }
  if (!S.fDay || S.fFrom == null || !sb) return;
  const btn = $("bSend"); btn.disabled = true; m.textContent = T("bSending");
  const row = { id: crypto.randomUUID(), ref: newRef().replace("AAS-", "BK-"), day: S.fDay, start_min: S.fFrom, dur_min: S.fDur, name, phone,
    team: $("bTeam").value.trim() || null, notes: $("bNotes").value.trim() || null, lang: LANG };
  const price = runPrice(S.fFrom, S.fDur);
  const { error } = await sb.from("bookings").insert(row);
  btn.disabled = false;
  if (error) {
    const k = (String(error.message || "").match(/BK_[A-Z]+/) || [])[0];
    m.textContent = T("bErr")[k] || T("bErr").def; m.classList.add("err");
    await loadField(); renderField(); return;
  }
  m.textContent = "";
  S.bkDone = { ...row, price }; $("bPush").hidden = false; $("bPushMsg").textContent = "";
  try { localStorage.setItem("aas-bk", row.ref); } catch (e) {}
  $("bkCode").value = row.ref;
  ["bTeam", "bNotes"].forEach(id => { $(id).value = ""; });
  S.fDay = null; S.fFrom = null;
  await loadField(); renderField();
  $("fDone").scrollIntoView({ behavior: "smooth", block: "center" });
});
$("bCopy").addEventListener("click", e => copy(S.bkDone.ref, e.currentTarget, $("bDoneMsg")));
$("bAgain").addEventListener("click", () => { S.bkDone = null; renderField(); });
$("bkForm").addEventListener("submit", async e => {
  e.preventDefault();
  const m = $("bkMsg"), code = $("bkCode").value.trim().toUpperCase(); m.className = "msg"; $("bkRes").innerHTML = "";
  if (!code || !sb) return;
  m.textContent = "…";
  const { data, error } = await sb.rpc("get_booking", { p_ref: code });
  if (error || !data) { m.textContent = T("bkNone"); m.classList.add("err"); return; }
  m.textContent = "";
  const st = data.status, cur = S.fs ? S.fs.currency : "";
  $("bkRes").innerHTML = `<div class="bk"><div class="when"><b>${esc(fmtM(bS(data)))}</b><small>${esc(fmtDay(data.day))}</small></div>
    <div class="who"><strong>${esc(span(data))}</strong><small>${esc(T("fMins")(bD(data)))} · ${esc(T("fTotal")(money(data.price), cur))}</small><small>${esc(data.ref)}</small></div>
    <span class="st ${esc(st)}">${esc(T("bkSt")[st] || st)}</span></div>`;
});

/* ---------- field booking (admin and booking staff) ---------- */
const canField = () => !!(S.me.admin || S.me.field);
async function loadFieldAdmin() {
  if (!canField()) { S.bks = []; S.blocks = []; S.fstaff = []; return; }
  const t = MCT();
  const [b, k, f] = await Promise.all([
    sb.from("bookings").select("*").gte("day", addDays(t.day, -60)).order("day").order("start_min"),
    sb.from("field_blocks").select("*").gte("day", t.day).order("day").order("start_hour"),
    S.me.owner ? sb.from("field_staff").select("*").order("created_at") : Promise.resolve({ data: [] })
  ]);
  S.bks = b.data || []; S.blocks = k.data || []; S.fstaff = f.data || [];
}
const isUpcoming = b => { const t = MCT(); return b.day > t.day || (b.day === t.day && bS(b) + bD(b) > t.min); };
const waLink = (phone, text) => { let d = String(phone || "").replace(/\D/g, ""); if (d.length === 8) d = "968" + d; return `https://wa.me/${d}?text=${encodeURIComponent(text)}`; };
const hourOpts = (from, to, sel) => { let o = ""; for (let h = from; h <= to; h++) o += `<option value="${h}"${h === sel ? " selected" : ""}>${esc(h === 24 ? fmtH(0) + " (24:00)" : fmtH(h))}</option>`; return o; };
const minOpts = sel => { let o = ""; for (let m = 0; m < 1440; m += 30) o += `<option value="${m}"${m === sel ? " selected" : ""}>${esc(fmtM(m))}</option>`; return o; };
function bkRow(b, acts) {
  const cur = S.fs ? S.fs.currency : "", st = b.status;
  return `<div class="bk"><div class="when"><b>${esc(fmtM(bS(b)))}</b><small>${esc(fmtDay(b.day))}</small></div>
    <div class="who"><strong>${esc(b.name)}${b.team ? ` · ${esc(b.team)}` : ""}</strong>
      <small><a href="tel:${esc(String(b.phone).replace(/[^\d+]/g, ""))}" style="direction:ltr;display:inline-block">${esc(b.phone)}</a> · ${esc(span(b))} · ${esc(T("fMins")(bD(b)))} · ${esc(money(b.price))} ${esc(cur)}</small>
      ${b.notes ? `<small>“${esc(b.notes)}”</small>` : ""}
      ${b.decided_by_name && st !== "pending" ? `<small>${esc(T("bkSt")[st])} · ${esc(b.decided_by_name)} · ${esc(fmtDT(b.decided_at))}</small>` : ""}</div>
    <div class="acts">${acts}</div></div>`;
}
function renderFieldAdmin() {
  if (!canField()) return;
  const cur = S.fs ? S.fs.currency : "", none = `<div class="empty">${esc(T("faNone"))}</div>`;
  const msg = (b, kind) => kind === "ok" ? T("faWaOk")(b.name, fmtDay(b.day, true), span(b), T("fMins")(bD(b)), money(b.price), cur)
    : kind === "no" ? T("faWaNo")(b.name, fmtDay(b.day, true), span(b)) : T("faWaCan")(b.name, fmtDay(b.day, true), span(b));
  const wa = (b, kind) => `<a class="btn ghost sm" target="_blank" rel="noopener noreferrer" href="${esc(waLink(b.phone, msg(b, kind)))}">${esc(T("faWa"))}</a>`;
  const req = S.bks.filter(b => b.status === "pending" && isUpcoming(b));
  const up = S.bks.filter(b => b.status === "confirmed" && isUpcoming(b));
  const hist = S.bks.filter(b => !(["pending", "confirmed"].includes(b.status) && isUpcoming(b))).slice().reverse().slice(0, 60);
  $("faReq").innerHTML = req.length ? req.map(b => bkRow(b, `<button type="button" class="sm" data-bk="ok" data-id="${esc(b.id)}">${esc(T("faOk"))}</button><button type="button" class="ghost sm dan" data-bk="no" data-id="${esc(b.id)}">${esc(T("faNo"))}</button>`)).join("") : none;
  let last = "", html = "";
  for (const b of up) { if (b.day !== last) { html += `<h4 class="bkday">${esc(fmtDay(b.day, true))}</h4>`; last = b.day; } html += bkRow(b, `${wa(b, "ok")}<button type="button" class="ghost sm dan" data-bk="cancel" data-id="${esc(b.id)}">${esc(T("faCancel"))}</button>`); }
  $("faUp").innerHTML = html || none;
  $("faHist").innerHTML = hist.length ? hist.map(b => bkRow(b, `<span class="st ${esc(b.status)}">${esc(T("bkSt")[b.status])}</span>${b.status === "rejected" ? wa(b, "no") : b.status === "cancelled" ? wa(b, "can") : ""}`)).join("") : none;
  $("kRows").innerHTML = S.blocks.length ? S.blocks.map(k => `<div class="bk"><div class="when"><b>${esc(fmtH(k.start_hour))}</b><small>${esc(fmtDay(k.day))}</small></div><div class="who"><strong>${esc(fmtDay(k.day, true))}</strong><small>${k.start_hour === 0 && k.end_hour === 24 ? esc(T("faWhole")) : `${esc(fmtH(k.start_hour))} – ${esc(fmtH(k.end_hour))}`}${k.reason ? ` · ${esc(k.reason)}` : ""}</small></div><div class="acts"><button type="button" class="ghost sm" data-unblock="${esc(k.id)}">${esc(T("faUnblock"))}</button></div></div>`).join("") : "";
  $("faSetP").hidden = !S.me.admin; $("faStaffP").hidden = !S.me.owner;
  $("fsLink").value = bookUrl(); $("fsLinkWa").href = "https://wa.me/?text=" + encodeURIComponent(T("linkShareMsg")(bookUrl())); renderPushState();
  $("fsRows").innerHTML = S.fstaff.length ? S.fstaff.map(s => `<div class="bk"><div class="when"><b>★</b></div><div class="who"><strong>${esc(s.name || shortUser(s.email))}</strong><small style="direction:ltr;display:inline-block">${esc(shortUser(s.email))}</small></div><div class="acts"><button type="button" class="ghost sm dan" data-fsrm="${esc(s.user_id)}">${esc(T("fsRemove"))}</button></div></div>`).join("") : `<div class="empty">${esc(T("fsNone"))}</div>`;
  const fs = S.fs, t = MCT();
  if (fs && S.me.admin && $("sOpen").dataset.v !== JSON.stringify(fs) + LANG) {
    $("sOpen").dataset.v = JSON.stringify(fs) + LANG;
    $("sOpen").innerHTML = hourOpts(0, 23, fs.open_hour); $("sClose").innerHTML = hourOpts(1, 24, fs.close_hour); $("sNight").innerHTML = hourOpts(0, 24, fs.night_from);
    $("sDayP").value = +fs.day_price; $("sNightP").value = +fs.night_price; $("sCur").value = fs.currency; $("sAhead").value = fs.days_ahead;
    $("sNote").value = fs.note || ""; $("sIsOpen").checked = !!fs.is_open; $("sWa").value = fs.wa_number || "";
  }
  if (!$("aStart").options.length || $("aStart").dataset.l !== LANG) {
    $("aStart").dataset.l = LANG;
    $("aStart").innerHTML = minOpts(fs ? fs.open_hour * 60 : 960); $("kFrom").innerHTML = hourOpts(0, 23, fs ? fs.open_hour : 16); $("kTo").innerHTML = hourOpts(1, 24, fs ? fs.close_hour : 24);
    $("aHours").innerHTML = [60, 90, 120, 150, 180, 240].map(d => `<option value="${d}">${esc(T("fDurTxt")(d))}</option>`).join("");
    $("aDay").min = t.day; $("kDay").min = t.day; if (!$("aDay").value) $("aDay").value = t.day; if (!$("kDay").value) $("kDay").value = t.day;
  }
  $("kFrom").disabled = $("kTo").disabled = $("kWhole").checked;
}
const bkErr = e => { const k = (String((e && e.message) || "").match(/BK_[A-Z]+/) || [])[0]; return k === "BK_TAKEN" || k === "BK_BLOCKED" ? T("faTaken") : k === "BK_PAST" ? T("faPastErr") : T("notAllowed"); };
const bkLabel = b => `${b.name} · ${fmtDay(b.day)} ${fmtM(bS(b))}`;
$("ap-field").addEventListener("click", async e => {
  const r = e.target.closest("[data-fsrm]");
  if (r) {
    const s = S.fstaff.find(x => x.user_id === r.dataset.fsrm); if (!s) return;
    if (r.dataset.sure !== "1") { r.dataset.sure = "1"; r.textContent = T("faSure"); return; }
    r.disabled = true;
    const { error } = await sb.from("field_staff").delete().eq("user_id", s.user_id);
    if (error) { $("fsMsg").textContent = T("notAllowed"); $("fsMsg").className = "msg err"; r.disabled = false; return; }
    await addLog("fsRm", null, s.name || shortUser(s.email));
    await loadFieldAdmin(); render(); return;
  }
  const u = e.target.closest("[data-unblock]");
  if (u) {
    const k = S.blocks.find(x => x.id === u.dataset.unblock); if (!k) return;
    if (u.dataset.sure !== "1") { u.dataset.sure = "1"; u.textContent = T("faSure"); return; }
    u.disabled = true;
    const { error } = await sb.from("field_blocks").delete().eq("id", k.id);
    if (error) { $("kMsg").textContent = T("notAllowed"); $("kMsg").className = "msg err"; u.disabled = false; return; }
    await addLog("bkUnblock", null, `${fmtDay(k.day)} ${fmtH(k.start_hour)}–${fmtH(k.end_hour)}`);
    await Promise.all([loadFieldAdmin(), loadField()]); render(); return;
  }
  const b = e.target.closest("[data-bk]"); if (!b) return;
  const bk = S.bks.find(x => x.id === b.dataset.id); if (!bk) return;
  const a = b.dataset.bk, m = $("aMsg"); m.className = "msg"; m.textContent = "";
  if (a !== "ok" && b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = T("faSure"); return; }
  b.disabled = true;
  const status = a === "ok" ? "confirmed" : a === "no" ? "rejected" : "cancelled";
  const { error } = await sb.from("bookings").update({ status, decided_at: new Date().toISOString(), decided_by: S.session.user.id, decided_by_name: S.me.name }).eq("id", bk.id);
  if (error) { m.textContent = bkErr(error); m.classList.add("err"); b.disabled = false; return; }
  await addLog(a === "ok" ? "bkOk" : a === "no" ? "bkNo" : "bkCancel", null, bkLabel(bk));
  await Promise.all([loadFieldAdmin(), loadField()]); render();
  const cur = S.fs ? S.fs.currency : "", w = `${fmtDay(bk.day, true)}`;
  const txt = a === "ok" ? T("faWaOk")(bk.name, w, span(bk), T("fMins")(bD(bk)), money(bk.price), cur) : a === "no" ? T("faWaNo")(bk.name, w, span(bk)) : T("faWaCan")(bk.name, w, span(bk));
  m.className = "msg ok"; m.innerHTML = `${esc(T("faWaNow")(bk.name))} <a class="btn sm" target="_blank" rel="noopener noreferrer" href="${esc(waLink(bk.phone, txt))}">${esc(T("faWa"))}</a>`;
});
$("fsAdd").addEventListener("click", async () => {
  const m = $("fsMsg"); m.className = "msg";
  const u = $("fsUser").value.trim().toLowerCase(), name = $("fsName").value.trim();
  if (!(userOk(u) || u.includes("@"))) { m.textContent = T("lNeed"); m.classList.add("err"); return; }
  const pw = $("fsPass").value;
  if (pw && !u.includes("@")) {
    if (!(await createAccount("staff", u, name, pw, m))) return;
    await addLog("fsAdd", null, name || u);
    $("fsUser").value = ""; $("fsName").value = ""; $("fsPass").value = ""; m.textContent = T("cuMade")(u); m.classList.add("ok");
    await loadFieldAdmin(); render(); return;
  }
  const { data, error } = await sb.rpc("add_field_staff", { p_email: toLogin(u), p_name: name });
  if (error) { m.textContent = T("notAllowed"); m.classList.add("err"); return; }
  if (!data) { m.textContent = T("cuNeedPw"); m.classList.add("err"); $("fsPass").focus(); return; }
  await addLog("fsAdd", null, name || u);
  $("fsUser").value = ""; $("fsName").value = ""; m.textContent = T("fsAdded"); m.classList.add("ok");
  await loadFieldAdmin(); render();
});
$("kWhole").addEventListener("change", () => { $("kFrom").disabled = $("kTo").disabled = $("kWhole").checked; });
$("kAdd").addEventListener("click", async () => {
  const m = $("kMsg"); m.className = "msg";
  const day = $("kDay").value, whole = $("kWhole").checked, from = whole ? 0 : +$("kFrom").value, to = whole ? 24 : +$("kTo").value;
  if (!day || to <= from) { m.textContent = T("faNeedDay"); m.classList.add("err"); return; }
  const { error } = await sb.from("field_blocks").insert({ day, start_hour: from, end_hour: to, reason: $("kReason").value.trim() || null });
  if (error) { m.textContent = T("notAllowed"); m.classList.add("err"); return; }
  await addLog("bkBlock", null, `${fmtDay(day)} ${whole ? T("faWhole") : `${fmtH(from)}–${fmtH(to)}`}`);
  $("kReason").value = ""; m.textContent = T("faBlocked"); m.classList.add("ok");
  await Promise.all([loadFieldAdmin(), loadField()]); render();
});
$("aAdd").addEventListener("click", async () => {
  const m = $("aAddMsg"); m.className = "msg";
  const day = $("aDay").value, start = +$("aStart").value, dur = +$("aHours").value, name = $("aName").value.trim(), phone = toLatin($("aPhone").value.trim());
  if (!day) { m.textContent = T("faNeedDay"); m.classList.add("err"); return; }
  if (name.length < 2 || !/^[+\d][\d\s-]{6,}$/.test(phone)) { m.textContent = T("bNeed"); m.classList.add("err"); return; }
  if (start + dur > 1440) { m.textContent = T("faNeedDay"); m.classList.add("err"); return; }
  const row = { id: crypto.randomUUID(), ref: newRef().replace("AAS-", "BK-"), day, start_min: start, dur_min: dur, name, phone, team: $("aTeam").value.trim() || null,
    status: "confirmed", decided_at: new Date().toISOString(), decided_by: S.session.user.id, decided_by_name: S.me.name, lang: LANG };
  const { error } = await sb.from("bookings").insert(row);
  if (error) { m.textContent = bkErr(error); m.classList.add("err"); return; }
  await addLog("bkAdd", null, bkLabel(row));
  ["aName", "aPhone", "aTeam"].forEach(id => { $(id).value = ""; });
  m.textContent = T("faAdded"); m.classList.add("ok");
  await Promise.all([loadFieldAdmin(), loadField()]); render();
});
$("sSave").addEventListener("click", async () => {
  const m = $("sMsg"); m.className = "msg";
  const p = { open_hour: +$("sOpen").value, close_hour: +$("sClose").value, night_from: +$("sNight").value, day_price: +toLatin($("sDayP").value), night_price: +toLatin($("sNightP").value),
    currency: $("sCur").value.trim() || "OMR", days_ahead: Math.min(120, Math.max(1, +toLatin($("sAhead").value) || 30)),
    is_open: $("sIsOpen").checked, note: $("sNote").value.trim() || null, wa_number: toLatin($("sWa").value).replace(/[^\d+ ]/g, "").trim() || null, updated_at: new Date().toISOString() };
  if (p.close_hour <= p.open_hour || !(p.day_price >= 0) || !(p.night_price >= 0)) { m.textContent = T("faBad"); m.classList.add("err"); return; }
  const { error } = await sb.from("field_settings").update(p).eq("id", 1);
  if (error) { m.textContent = T("notAllowed"); m.classList.add("err"); return; }
  await addLog("bkSet", null, "");
  m.textContent = T("faSaved"); m.classList.add("ok");
  await loadField(); render();
});
/* ---------- phone notifications ---------- */
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const pushOK = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const b64u = s => { const r = atob((s + "=".repeat((4 - s.length % 4) % 4)).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(r, c => c.charCodeAt(0)); };
const bookUrl = () => location.origin + location.pathname + "?book";
async function pushSubscribe() {
  if (!pushOK()) throw new Error(isIOS() && !standalone() ? "pushIOS" : "pushNo");
  const perm = await Notification.requestPermission();
  if (perm !== "granted") throw new Error("pushDenied");
  const reg = await navigator.serviceWorker.register("sw.js");
  await navigator.serviceWorker.ready;
  const { data: key } = await sb.rpc("push_public_key");
  if (!key) throw new Error("pushErr");
  let s = await reg.pushManager.getSubscription();
  if (!s) s = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(key) });
  const j = s.toJSON(); return { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth };
}
const pushFail = (el, e) => { el.className = "msg err"; el.textContent = T(["pushIOS", "pushNo", "pushDenied"].includes(e && e.message) ? e.message : "pushErr"); };
async function renderPushState() {
  let on = false;
  try {
    if (pushOK() && Notification.permission === "granted" && S.session && localStorage.getItem("aas-push") === S.session.user.id) {
      const reg = await navigator.serviceWorker.getRegistration(); on = !!(reg && await reg.pushManager.getSubscription());
    }
  } catch (e) {}
  $("pushOn").hidden = on; $("pushOffB").hidden = !on;
  if (on && !$("pushMsg").textContent) { $("pushMsg").className = "msg ok"; $("pushMsg").textContent = T("pushIsOn"); }
}
$("pushOn").addEventListener("click", async () => {
  const m = $("pushMsg"); m.className = "msg"; m.textContent = "…";
  try {
    const s = await pushSubscribe();
    const { error } = await sb.rpc("push_staff", { p_endpoint: s.endpoint, p_p256dh: s.p256dh, p_auth: s.auth, p_lang: LANG });
    if (error) throw new Error("pushErr");
    try { localStorage.setItem("aas-push", S.session.user.id); } catch (e) {}
    m.className = "msg ok"; m.textContent = T("pushIsOn"); renderPushState();
  } catch (e) { pushFail(m, e); }
});
$("pushOffB").addEventListener("click", async () => {
  try {
    const reg = await navigator.serviceWorker.getRegistration(), s = reg && await reg.pushManager.getSubscription();
    if (s) await sb.rpc("push_staff_off", { p_endpoint: s.endpoint });
    localStorage.removeItem("aas-push");
  } catch (e) {}
  $("pushMsg").className = "msg"; $("pushMsg").textContent = T("pushOffDone"); renderPushState();
});
$("bPush").addEventListener("click", async () => {
  const m = $("bPushMsg"); m.className = "msg"; m.textContent = "…";
  try {
    const s = await pushSubscribe();
    const { data, error } = await sb.rpc("push_booking", { p_ref: S.bkDone.ref, p_endpoint: s.endpoint, p_p256dh: s.p256dh, p_auth: s.auth, p_lang: LANG });
    if (error || !data) throw new Error("pushErr");
    m.className = "msg ok"; m.textContent = T("bPushOn"); $("bPush").hidden = true;
  } catch (e) { pushFail(m, e); }
});
$("fsLinkCopy").addEventListener("click", e => copy(bookUrl(), e.currentTarget, $("fsLinkMsg")));

async function init() {
  applyLang();
  if (!ok) { status("noCfg"); render(); return; }
  try { S.invLink = !!new URLSearchParams(location.search).get("i"); } catch (e) {}
  try { const q = new URLSearchParams(location.search); S.bookOnly = q.has("book"); S.bkParam = (q.get("bk") || "").toUpperCase().slice(0, 11); } catch (e) {}
  try { S.invite = (new URLSearchParams(location.search).get("i") || localStorage.getItem("aas-invite") || "").toUpperCase().replace(/[^A-Z0-9]/g, "") || null; } catch (e) { S.invite = null; }
  try { const r = localStorage.getItem("aas-ref"); if (r) $("chkCode").value = r; } catch (e) {}
  try { const c = JSON.parse(localStorage.getItem("aas-cache") || "null"); if (c) { S.contracts = c.contracts || []; S.roles = c.roles || []; render(); } } catch (e) {}
  const session = sb.auth.getSession();
  try { const b = localStorage.getItem("aas-bk"); if (b) $("bkCode").value = b; } catch (e) {}
  await Promise.all([checkInvite(), loadPublic(), loadField()]); render();
  if (S.bkParam) { $("bkCode").value = S.bkParam; $("bkForm").requestSubmit(); }
  const { data } = await session;
  await onAuth(data.session);
  sb.auth.onAuthStateChange((_e, session) => { if ((session && session.access_token) !== (S.session && S.session.access_token)) onAuth(session); });
  if (location.hash === "#check" && $("chkCode").value) lookup($("chkCode").value);
}
init();
})();
