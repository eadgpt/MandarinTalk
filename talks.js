// More conversations, in a plain format that is easy to add to.
//   # id | module | title | who speaks | your part
//   T they say | English
//   + the good reply | English | why it works
//   - the other reply | English | why it does not
// A reading can be fixed with 字[pīn]. Chinese here was written by Claude and has not been checked by a native speaker yet.
(function () {
const text = `
# jewel | changi | Questions at Jewel | 李局长 | A visiting official is looking up at the waterfall. You are the guide.
T 这个瀑布真壮观！有多高？ | What a magnificent waterfall! How tall is it?
+ 四十米，是全世界最高的室内瀑布。 | Forty metres. It's the tallest indoor waterfall in the world. | Figure first, then why it matters.
- 十四米，是全世界最高的室内瀑布。 | Fourteen metres. It's the tallest indoor waterfall in the world. | 十四 is 14 and 四十 is 40. Listen for which part comes first.
T 水是从哪里来的？ | Where does the water come from?
+ 用的是收集来的雨水。 | It uses collected rainwater. | 用的是… answers "what is used" neatly.
- 水是冷的。 | The water is cold. | 从哪里来 asks where it comes from, not what it is like.
T 本地人也来这儿吗？ | Do local people come here too?
+ 常来，很多新加坡人周末会来这里。 | Often. Many Singaporeans come here at the weekend. | 常来 answers first, then you add detail.
- 本地人不可以进来。 | Local people can't come in. | Jewel is open to everyone, not only to travellers.
T 我想给家人买点儿礼物。 | I'd like to buy a few gifts for my family.
+ 好的，我带您去，我们还有半个小时。 | Certainly, I'll take you. We still have half an hour. | You guide, and you give the time limit gently.
- 您自己去吧，我在这儿等。 | Go by yourself. I'll wait here. | A host goes with the guest, above all a senior one.
T 我们合个影吧？ | Shall we take a photo together?
+ 好啊，瀑布是最好的背景。 | Of course. The waterfall is the best background. | 合影 is a group photo. Suggesting the spot keeps you in charge.
- 好的，再见。 | OK, goodbye. | 合影 means take a photo together. It is not a goodbye.

# chairman | leaders | Five minutes with the chairman | 李董 | You have five minutes to ask Chairman Li for 500,000 more.
T 进来吧，我只有五分钟。 | Come in. I only have five minutes.
+ 李董，我先说结论：项目进展顺利。 | Chairman Li, the conclusion first: the project is going well. | 先说结论 is what a busy leader wants to hear.
- 李董，这件事说来话长。 | Chairman Li, it's a long story. | 说来话长 warns of a long story. You have five minutes.
T 有什么问题吗？ | Are there any problems?
+ 预算还差一点，想请您支持。 | The budget is a little short. I'd like to ask for your support. | Name the problem, then the request. 请您支持 is respectful.
- 没有问题，您不用管。 | No problem, you needn't bother about it. | 不用管 tells the chairman to stay out of it, and you do need help.
T 差多少？ | How much short?
+ 大约差五十万。 | About 500,000 short. | 五十万 = 50 × 万.
- 大约差五万。 | About 50,000 short. | 五万 is 50,000. You need 500,000, which is 五十万.
T 为什么现在才说？ | Why are you only telling me now?
+ 是我考虑不周，以后会早点儿向您汇报。 | I didn't think it through. I'll report to you earlier in future. | Own it, then say what changes. It ends the matter.
- 因为您一直很忙。 | Because you've been busy all along. | It may be true, but it puts the blame on the chairman.
T 好吧，我同意。明天把方案给我。 | All right, I agree. Give me the plan tomorrow.
+ 谢谢李董，明天上午交给您。 | Thank you, Chairman Li. You'll have it tomorrow morning. | Thanks, plus an exact time.
- 明天可能不行，再说吧。 | Tomorrow may not work. We'll see. | 再说吧 sounds like putting it off, just after getting a yes.

# hometown | chinaaviation | Where are you from? | 张先生 | You are chatting with an airline guest on the way to dinner.
T 你去过中国吗？ | Have you been to China?
+ 去过，我去过北京和成都。 | Yes, I've been to Beijing and Chengdu. | 过 means you have done it before. Answer 去过吗 with 去过.
- 是的，我去中国。 | Yes, I go to China. | Without 过 it does not say you have been there.
T 你觉得成都怎么样？ | What did you think of Chengdu?
+ 很喜欢，菜很好吃，人也很热情。 | I loved it. The food is good and the people are warm. | Food and people: two safe things to praise anywhere.
- 还可以吧，太辣了。 | It's all right. Too spicy. | 还可以吧 is lukewarm. Praise something first.
T 你猜我是哪里人？ | Guess where I'm from.
+ 听您的口音，是东北人吗？ | From your accent, are you from the northeast? | 口音 = accent. A friendly guess gets people talking about home.
- 您是外国人吗？ | Are you a foreigner? | 哪里人 asks which city or province in China.
T 对，我是哈尔滨人。冬天特别冷！ | Yes, I'm from Harbin. The winters are really cold!
+ 我听说哈尔滨的冰雪节很有名。 | I've heard that Harbin's ice festival is famous. | 我听说… shows interest without claiming to know.
- 哈尔滨离海南很近吧？ | Harbin is close to Hainan, isn't it? | Harbin is in the far north and Hainan in the far south.
T 欢迎你冬天来玩！ | Come and visit in winter!
+ 好啊，到时候我去找您。 | I'd love to. I'll come and find you then. | 到时候 = when the time comes. Warm, and commits to nothing.
- 不去，太冷了。 | I won't go, it's too cold. | He is being kind. Accept the invitation, even if you may never go.

# heavybag | airport | The bag is too heavy | 旅客 | You are at the check-in counter. The passenger is flying to Chengdu.
T 你好，我去成都。 | Hello, I'm going to Chengdu.
+ 您好，您要托运几件行李？ | Hello, how many bags would you like to check in? | 件 is the counting word for luggage.
- 您好，您要买几件行李？ | Hello, how many bags would you like to buy? | 买 is buy. To check in a bag is 托运.
T 一件。没有超重吧？ | One. It's not overweight, is it?
+ 不好意思，超重了三公斤。 | I'm sorry, it's three kilos over. | Apology first, then the exact figure.
- 太重了，不行。 | Too heavy. No. | Clear, but blunt. Passengers expect 不好意思 first.
T 那怎么办？要加钱吗？ | What do I do? Must I pay more?
+ 您可以把一些东西放到随身行李里。 | You can move some things to your hand luggage. | Offer the free way first.
- 您可以把充电宝放到托运行李里。 | You can put your power bank in the checked bag. | Power banks and loose lithium batteries must stay in hand luggage.
T 好，我拿出来一些。现在可以了吗？ | OK, I've taken some out. Is it all right now?
+ 可以了。请十点十五分到C12登机口。 | It's fine now. Please be at gate C12 at 10:15. | Time first, then place. That is the Chinese order.
- 可以了。请十点十五分到成都。 | It's fine now. Please be in Chengdu at 10:15. | The passenger needs the gate, 登机口, not the city.
T 谢谢，登机口远吗？ | Thanks. Is the gate far?
+ 不远，走路大概十分钟。 | Not far, about ten minutes on foot. | 十分钟 = ten minutes.
- 十分远。 | Extremely far. | 十分 without 钟 means "extremely".

# missed | airport | A missed connection | 旅客 | You work at the transfer desk. A passenger's first flight landed late.
T 飞机晚点了，我赶不上去北京的航班了！ | The plane was late. I can't make my flight to Beijing!
+ 您别着急，我马上帮您查。 | Don't worry, I'll check for you right away. | Calm first, then action.
- 您为什么来晚了？ | Why are you late? | The flight was late, not the passenger.
T 今天还有别的航班吗？ | Are there any other flights today?
+ 今晚八点还有一班，我帮您改签。 | There's one more at eight tonight. I'll move you to it. | 改签 = change to another flight.
- 今晚八点还有一班，我帮您退票。 | There's one more at eight tonight. I'll refund your ticket. | 退票 is a refund. To change the flight, say 改签.
T 我的行李怎么办？ | What about my bags?
+ 行李会转到新的航班，您不用取。 | Your bags will move to the new flight. You needn't collect them. | It answers the worry and says what not to do.
- 您的行李很漂亮。 | Your bags are very nice. | 怎么办 asks what will be done about them.
T 还要等六个小时，太累了。 | Six more hours to wait. I'm so tired.
+ 辛苦您了。这是餐券，休息区在二楼。 | It's been hard on you. Here's a meal voucher. The rest area is on the second floor. | 辛苦您了 shows you see how tired they are.
- 六个小时不长。 | Six hours isn't long. | It plays down how they feel.
T 谢谢，你帮了我大忙。 | Thank you, you've been a great help.
+ 应该的，祝您一路平安！ | It's what I should do. Have a safe journey! | 应该的 is the easy, modest answer to thanks at work.
- 对，我很忙。 | Yes, I'm very busy. | 帮忙 is to help. 忙 alone is busy.

# unwell | cabin | A passenger feels unwell | 旅客 | You are cabin crew. A passenger has pressed the call button.
T 你好，我有点儿不舒服。 | Hello, I'm not feeling very well.
+ 您哪里不舒服？ | Where do you feel unwell? | Crew and doctors both ask it this way.
- 没关系，快到了。 | Never mind, we're nearly there. | It brushes the problem off. Find out what is wrong first.
T 我头晕，有点儿想吐[tù]。 | I'm dizzy and I feel a bit sick.
+ 我给您拿杯温水，您先休息一下。 | I'll bring you some warm water. Please rest first. | 温水, warm water, is what most Chinese passengers want when unwell.
- 我给您拿杯冰咖啡。 | I'll bring you an iced coffee. | Cold drinks are rarely offered to someone who feels sick.
T 谢谢。我今天忘了吃药。 | Thank you. I forgot to take my medicine today.
+ 您平时吃什么药？ | What medicine do you usually take? | 平时 = usually. The answer helps a doctor.
- 您平时吃什么菜？ | What dishes do you usually eat? | 药 is medicine, 菜 is food. Both go with 吃.
T 降血压的药，在我的包里。 | Blood pressure tablets. They're in my bag.
+ 我帮您拿，是哪个包？ | I'll get it for you. Which bag is it? | Offer, then ask the one thing you need.
- 您的包太大了。 | Your bag is too big. | Not now. The passenger needs the medicine.
T 我好多了，谢谢你。 | I feel much better, thank you.
+ 不客气，有需要随时叫我。 | You're welcome. Call me whenever you need to. | 随时 = at any time.
- 太好了，那您可以下飞机了。 | Great, then you can get off the plane. | You are still in the air.

# newroute | industry | A new route to Singapore | 航线经理 | You are from Changi. An airline planner is thinking about a new flight.
T 我们在考虑开通新加坡航线。 | We're thinking about opening a Singapore route.
+ 太好了！你们打算从哪个城市飞？ | Great! Which city would you fly from? | Show you are glad, then ask an open question.
- 是吗？你们有多少钱？ | Really? How much money do you have? | Money comes much later, and never this directly.
T 杭州。你觉得需求怎么样？ | Hangzhou. What do you think of the demand?
+ 需求不错，商务和旅游的旅客都很多。 | Demand is good. There are many business and leisure travellers. | An opinion with a reason behind it.
- 杭州很漂亮。 | Hangzhou is beautiful. | True, but 需求 asks about demand.
T 我们想先每周飞三班。 | We'd like to start with three flights a week.
+ 好的，一个星期三班，以后可以再增加。 | All right, three flights a week. You can add more later. | You repeat the number in other words, so nobody mishears.
- 好的，每个星期三飞一班。 | All right, one flight every Wednesday. | 星期三 is Wednesday. 一个星期三班 is three flights a week.
T 新航线有什么优惠吗？ | Is there any special offer for new routes?
+ 我们有奖励政策，我给您介绍一下。 | We have an incentive scheme. Let me explain it. | 奖励政策 = incentive scheme.
- 没有，买一送一。 | No, buy one get one free. | 买一送一 belongs in a shop.
T 好，你先把资料发给我。 | Good. Send me the information first.
+ 没问题，今天下班之前发给您。 | No problem. You'll have it before the end of today. | A clear time builds trust.
- 资料很多，您自己上网找吧。 | There's a lot. Look for it online yourself. | It pushes the work back to the customer.

# cards | meetings | First meeting, first card | 王经理 | You are meeting an airline manager for the first time.
T 您好，我姓王，这是我的名片。 | Hello, my name is Wang. This is my card.
+ 王经理，您好！这是我的名片，请多多指教。 | Hello, Manager Wang! This is mine. I look forward to learning from you. | Read the card, use the title, and give yours with both hands.
- 谢谢，我先放口袋里。 | Thanks, I'll just put it in my pocket. | Read it first. Pocketing a card at once looks careless.
T 请问怎么称呼您？ | How should I address you?
+ 我叫丽莎，叫我丽莎就行。 | I'm Lisa. Just call me Lisa. | …就行 = that will do. Friendly and simple.
- 我很好，谢谢。 | I'm fine, thank you. | 怎么称呼 asks for your name, not how you are.
T 您的中文说得[de]真好！ | Your Chinese is so good!
+ 哪里哪里，我还在学习。 | Not at all, I'm still learning. | 哪里哪里 is the classic modest reply.
- 对，我说得[de]很好。 | Yes, I speak it very well. | Agreeing with praise sounds boastful in Chinese.
T 您负责哪个市场？ | Which market do you look after?
+ 我负责中国市场。 | I look after the China market. | Use the same words back: 负责…市场.
- 我常去超市。 | I often go to the supermarket. | 市场 here is a business market, not a place to shop.
T 太好了，方便加个微信吗？ | Great. May I add you on WeChat?
+ 当然，我扫您吧。 | Of course. Let me scan yours. | Offering to scan is a small courtesy.
- 我没带名片。 | I haven't brought a card. | 微信 is WeChat. Open your phone, not your card case.

# price | negotiation | Asking for a better price | 供应商 | A supplier is quoting. Your budget is 90,000.
T 我们的报价是十万。 | Our quote is 100,000.
+ 谢谢，这比我们的预算高一点。 | Thank you. It's a little above our budget. | 高一点 keeps the door open.
- 太贵了，你在开玩笑吧？ | Too expensive. Are you joking? | Fine between friends. In a first round it can cost them face.
T 你们的预算是多少？ | What is your budget?
+ 九万左右，价格可以再谈吗？ | Around 90,000. Can we still talk about the price? | 左右 after a number means "around".
- 九十万左右，价格可以再谈吗？ | Around 900,000. Can we still talk about the price? | 九十万 is 900,000. Your budget is 九万.
T 最低九万五，不能再低了。 | 95,000 at the lowest. We can't go lower.
+ 如果我们签两年，九万可以吗？ | If we sign for two years, would 90,000 be possible? | Give something to get something: 如果…
- 那算了，我们不谈了。 | Forget it then, we're done talking. | 算了 ends the talk. You were only 5,000 apart.
T 签两年的话，九万二，怎么样？ | For two years, how about 92,000?
+ 好，我们各让一步，就九万二。 | Good, we each give a little. 92,000 it is. | 各让一步 = each side takes one step back. Nobody loses face.
- 好，那就两万九。 | Good, 29,000 then. | 九万二 is 92,000. 两万九 is 29,000.
T 那就这么定了！ | It's settled then!
+ 合作愉快！我来准备合同。 | To working together! I'll prepare the contract. | 合作愉快 is said with the handshake.
- 我再考虑考虑。 | Let me think about it some more. | After 定了, doubt makes it look as if you were not serious.

# moving | office | Moving a meeting | 陈秘书 | You are calling a client's office. Thursday no longer works for you.
T 喂，您好，请问哪位？ | Hello, who's calling, please?
+ 您好，我是樟宜机场的丽莎。 | Hello, this is Lisa from Changi Airport. | Place first, then name: 樟宜机场的丽莎.
- 您好，我找丽莎。 | Hello, I'm looking for Lisa. | 哪位 asks who you are, not who you want.
T 丽莎您好，有什么事吗？ | Hello Lisa, what can I do for you?
+ 不好意思，周四的会可以改到周五吗？ | Sorry, could Thursday's meeting move to Friday? | 改到 = move to.
- 不好意思，周四的会取消了。 | Sorry, Thursday's meeting is cancelled. | 取消 cancels it. You only want to move it, 改到.
T 周五上午可以，下午张总不在。 | Friday morning is fine. Mr Zhang is away in the afternoon.
+ 那周五上午十点，可以吗？ | Then how about ten on Friday morning? | You heard 上午 and gave an exact time.
- 那周五下午三点，可以吗？ | Then how about three on Friday afternoon? | 下午张总不在: he is not there in the afternoon.
T 可以，还是在我们公司吗？ | That works. Still at our office?
+ 对，还是在您那儿，我会准时到。 | Yes, still at your place. I'll be on time. | 还是 = still. 准时 = on time.
- 我还没到公司。 | I haven't got to the office yet. | 还是在 asks whether the place is the same.
T 好的，我跟张总说一声。 | All right, I'll let Mr Zhang know.
+ 麻烦您了，到时候见。 | Thank you for the trouble. See you then. | 麻烦您了 thanks someone for doing a task.
- 好，你快点儿。 | Good, be quick. | It sounds like an order.

# hotelroom | hotel | The room is not right | 前台 | You have just reached your hotel in Shanghai. You want a quiet, non-smoking room.
T 您好，请问您贵姓？ | Hello, may I have your surname?
+ 我姓陈，订了三晚。 | My surname is Chen. I've booked three nights. | Answer 贵姓 with 我姓….
- 我贵姓陈。 | My honourable surname is Chen. | 贵 is only for the other person's name.
T 您的房间在三楼，靠马路。 | Your room is on the third floor, facing the road.
+ 可以换一间安静一点的吗？ | Could I change to a quieter one? | 一点 after the word makes it "a bit more".
- 可以换一间热闹一点的吗？ | Could I change to a livelier one? | 热闹 is lively and noisy. Quiet is 安静.
T 十五楼有一间，不过是吸烟房。 | There's one on the fifteenth floor, but it's a smoking room.
+ 我要无烟房，还有别的吗？ | I'd like a non-smoking room. Is there another? | 无烟 = no smoke. 还有别的吗 keeps them looking.
- 好的，就这间吧。 | OK, I'll take this one. | 吸烟房 is a smoking room. You wanted 无烟房.
T 十二楼有一间无烟的，可以吗？ | There's a non-smoking one on the twelfth floor. Is that all right?
+ 可以，谢谢。早餐几点开始？ | Yes, thank you. What time does breakfast start? | Accept, then ask your next question.
- 十二点太晚了。 | Twelve o'clock is too late. | 十二楼 is the twelfth floor. 十二点 is twelve o'clock.
T 六点半，在二楼。这是您的房卡。 | Half past six, on the second floor. Here is your key card.
+ 谢谢，请问无线网密码是多少？ | Thank you. What is the Wi-Fi password? | 密码是多少: numbers take 多少.
- 谢谢，我六点半退房。 | Thank you, I'll check out at half past six. | They told you when breakfast starts. 退房 is check out.

# train | transport | Buying a train ticket | 售票员 | You are in Shanghai and need to reach Hangzhou this afternoon.
T 您好，去哪儿？ | Hello, where to?
+ 我要一张今天下午去杭州的票。 | I'd like a ticket to Hangzhou for this afternoon. | Time, then place, then 的票.
- 我要一张昨天去杭州的票。 | I'd like a ticket to Hangzhou for yesterday. | 昨天 is yesterday. 今天 is today.
T 两点的卖完了，三点半的可以吗？ | The two o'clock is sold out. Is half past three all right?
+ 可以，大概几点到？ | Yes. About what time does it arrive? | 几点到 = what time does it arrive.
- 可以，我两点上车。 | Yes, I'll board at two. | 卖完了 = sold out. Your train is the 三点半.
T 四点半左右。一等座还是二等座？ | Around half past four. First class or second class?
+ 二等座，最好靠窗。 | Second class, by the window if possible. | 最好 = ideally. A polite way to add a wish.
- 两个座位。 | Two seats. | 二等座 is second class. 两个座位 is two seats.
T 请出示您的护照。 | Your passport, please.
+ 给您。请问在哪个检票口？ | Here you are. Which ticket gate is it? | Hand it over with 给您.
- 我不去国外。 | I'm not going abroad. | Tickets in China are sold against your ID, even for short trips.
T 十二号检票口，三点十五分开始检票。 | Gate 12. Ticket checks start at 3:15.
+ 好的，谢谢您！ | OK, thank you! | Simple is right here.
- 好的，十二点检票。 | OK, checks at twelve o'clock. | 十二号 is the gate number. The time is 三点十五分.

# lunch | everyday | Ordering lunch | 服务员 | You are at a small restaurant with a friend. You cannot eat peanuts.
T 您好，几位？ | Hello, how many?
+ 两位。 | Two. | 位 is the polite counting word for people.
- 二楼。 | Second floor. | 几位 asks how many people.
T 想吃点儿什么？ | What would you like to eat?
+ 你们有什么推荐的？ | What do you recommend? | 推荐 = recommend. It saves reading the whole menu.
- 谢谢，我吃过了。 | Thanks, I've already eaten. | Then why sit down? That answers 吃饭了吗.
T 我们的宫保鸡丁很受欢迎。 | Our Kung Pao chicken is very popular.
+ 里面有花生吗？我对花生过敏。 | Are there peanuts in it? I'm allergic to them. | 宫保鸡丁 is normally made with peanuts, so always ask.
- 好，来一份。 | Good, one please. | 宫保鸡丁 is normally made with peanuts. Ask first.
T 有花生。那番茄炒蛋怎么样？ | It has peanuts. How about eggs with tomato?
+ 好的，来一份，少放点儿盐。 | Good, one please, with less salt. | 少放 = put in less.
- 好的，来一份，多放点儿花生。 | Good, one please, with extra peanuts. | 多放 = put in more. Peanuts are what you must avoid.
T 一共五十八块，怎么付？ | That's 58 yuan. How will you pay?
+ 我扫码付，谢谢。 | I'll scan to pay, thanks. | Most small places have a code on the table or counter.
- 我坐地铁。 | By metro. | 怎么付 asks how you will pay, not how you will travel.

# pharmacy | everyday | At the pharmacy | 药剂师 | You are on a work trip and have a sore throat.
T 您好，哪里不舒服？ | Hello, what's the matter?
+ 我嗓子疼，还有点儿咳嗽。 | I have a sore throat and a bit of a cough. | 嗓子 = throat. Say the part, then 疼.
- 我肚子饿了。 | I'm hungry. | 哪里不舒服 asks what feels wrong. 饿 is hungry.
T 发烧吗？ | Do you have a fever?
+ 不发烧。 | No fever. | Repeat the verb with 不. Short and clear.
- 恭喜发财！ | Wishing you wealth! | 发烧 is have a fever. 发财 is get rich.
T 您对什么药过敏吗？ | Are you allergic to any medicine?
+ 我对青霉素过敏。 | I'm allergic to penicillin. | Pattern: 对…过敏.
- 我不喜欢吃药。 | I don't like taking medicine. | 过敏 is a real reaction, not a dislike.
T 这个药一天吃三次，一次两片。 | Take this three times a day, two tablets each time.
+ 好的，饭前吃还是饭后吃？ | OK. Before or after meals? | 饭前 = before a meal, 饭后 = after.
- 好的，一天两次，一次三片。 | OK, twice a day, three tablets each time. | The numbers are swapped. 一天三次，一次两片.
T 饭后吃。多喝温水，早点儿休息。 | After meals. Drink plenty of warm water and rest early.
+ 好的，谢谢您。 | I will, thank you. | 好的 shows you have understood.
- 不用，我不渴。 | No need, I'm not thirsty. | It is advice for getting better. Just thank them.
`;
let t = null, line = null;
const cell = s => s.split("|").map(x => x.trim());
text.split("\n").forEach(raw => {
  const l = raw.trim(), c = cell(l.slice(2));
  if (!l) return;
  if (l[0] === "#") { t = { id: c[0], mod: c[1], title: c[2], who: c[3], role: c[4], lines: [] }; MTX.talks.push(t); }
  else if (l[0] === "T") { line = { t: c, a: [] }; t.lines.push(line); }
  else if (l[0] === "+") line.a.unshift(c);
  else if (l[0] === "-") line.a.push(c);
});
})();

// How the conversations are grouped on their own page.
MTX.talkGroups = [
  ["Hosting guests", ["arrival", "jewel", "chairman", "hometown", "toast"]],
  ["Business", ["cards", "newroute", "price", "moving"]],
  ["Airport and on board", ["heavybag", "missed", "unwell"]],
  ["On a trip", ["taxi", "train", "hotelroom", "lunch", "pharmacy"]]
];
