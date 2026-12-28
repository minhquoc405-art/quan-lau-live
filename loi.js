// ===== TẤT CẢ LỜI CÔ CHỦ =====
// Sửa / thêm câu thoải mái. {n} = tên khách.
const NOI = {
  // ----- khách chào / vào quán -----
  hi: ['{n} ghé quán à, ngồi đi con, lẩu nóng hổi nha!', '{n} vào rồi, cô mời chọn một món nào!', 'Ghế đỏ của {n} đây, ngồi chờ cô bật bếp nha!', 'Chào {n}, ăn cay hay không cay nào?', 'A {n} tới rồi, đúng lúc nồi lẩu vừa sôi!', 'Chào {n}, ngồi chơi thoải mái nha con!'],
  moi: ['{n} ơi, vào quán ngồi chơi! Bình luận bất kì là có ghế nha!', 'Chào {n}! Bình luận một câu là cô mời vào ghế ngồi liền!', '{n} mới ghé hả? Bình luận đi, cô xếp ghế cho ngồi nè!', 'Chào {n}! Bình luận vào ngồi đi, lát cô đố vui tặng nồi nước lẩu nha!', '{n} ghé quán kìa! Bình luận một câu vào ngồi chơi với cả nhà nha!'],
  lai: ['{n} quay lại rồi! Bình luận vào ngồi tiếp nha con!', 'Chào {n} ghé lại quán! Bình luận một câu là có ghế liền!'],
  // ----- cảm ơn -----
  tim: ['Cô cảm ơn {n} đã thả tim nha!', '{n} thả tim nhiệt tình ghê, cô cảm ơn nhiều!', 'Cảm ơn tim của {n} nha!', 'Cảm ơn {n} thả tim ủng hộ quán!'],
  tim2: ['Cô cảm ơn {n} đã thả tim! Bình luận bất kì để vào quán ngồi nha!', 'Cảm ơn tim của {n}! Bình luận một câu là có ghế liền!'],
  fol: ['Cảm ơn {n} đã follow quán nha!', 'Cảm ơn {n} đã follow, mai nhớ ghé tiếp nha!'],
  fol2: ['Cảm ơn {n} đã follow quán! Bình luận bất kì để vào ngồi nha!'],
  share: ['Cảm ơn {n} rủ thêm bạn tới quán!', 'Cảm ơn {n} đã chia sẻ quán nha!'],
  share2: ['Cảm ơn {n} chia sẻ quán! Bình luận bất kì để vào ngồi nha!'],
  cmt: ['Cảm ơn {n} đã bình luận nha!', '{n} nói chuyện vui ghê, cô cảm ơn nha!', 'Cô cảm ơn {n} ghé quán bình luận nha!', 'Cảm ơn {n}, ngồi chơi lâu lâu nha!', 'Cảm ơn {n}, lát cô đố vui có nồi nước lẩu đó nha!'],
  // ----- gõ tên món (phải nói rõ quà / số tim) -----
  hoi: ['{n} ơi, tặng {q} là có {m} liền!'],
  hoi0: ['{n} ơi, thả {t} tim là có 1 nồi {m} liền!'],
  // ----- tặng quà gọi món: q1 rau nấm ... q7 set Long Đế Yến, qn câu ngắn khi cô đang bận nói -----
  q1: ['{n} gọi rau nấm, có liền có liền!', 'Rau nấm cho {n}, tươi rói luôn nha!'],
  q2: ['{n} gọi viên thả lẩu, có liền có liền!', 'Viên thả lẩu cho {n}, thả vô nồi là nổi lên liền!'],
  q3: ['Cảm ơn {n}, bò ba chỉ của con đây, nhúng cái là ăn liền!', '{n} gọi bò ba chỉ, có liền có liền!'],
  q4: ['Cảm ơn {n}, hải sản của con đây, tươi roi rói luôn nha!', '{n} chịu chơi ghê, hải sản ra liền!'],
  q5: ['Cảm ơn {n}, combo lẩu Thái của con đây, chua cay nóng hổi luôn nha!', '{n} chịu chơi ghê, combo lẩu Thái ra liền!'],
  q6: ['Cảm ơn {n}, combo lẩu tôm hùm của con đây, nguyên con luôn nha!', '{n} chịu chơi ghê, combo lẩu tôm hùm ra liền!'],
  q7: ['{n} gọi set Long Đế Yến, đãi cả quán hải sản! Đại gia tới rồi bà con ơi!', 'Set Long Đế Yến của {n} đây! Cả quán được đãi hải sản, cảm ơn {n} nào!'],
  qn: ['Cảm ơn {n}!', 'Cảm ơn {n} nhiều nha!'],
  // ----- chuyện trong quán -----
  tien: ['{n} hết {t} nghìn, cô ghi sổ nha, mai ghé tiếp!', 'Của {n} là {t} nghìn, cảm ơn con, mai ghé nha!'],
  ban: ['{n} muốn mời {q}! Tặng quà bây giờ là món về bàn {q} nha!'],
  bung: ['{n} ăn khoẻ quá, chạy không kịp luôn!'],
  them: ['{n} ơi, ăn thêm gì không con?'],
  kin: ['Quán kín ghế, cô gói {s} mang về cho {n} nha!'],
  kinn: ['Quán kín ghế, cô gói mang về cho {n} nha!'],
  goi: ['Cô gói {s} mang về cho {n} nha, mai ghé tiếp!'],
  goin: ['Cô gói đồ mang về cho {n} nha!'],
  dzo: ['Một hai ba, dzô!'],
  goal: ['Bán được nhiều rau nấm quá, cô mời cả quán nồi nước lẩu nha!'],
  // ----- sự kiện: câu mở đầu phải nói rõ cần làm gì -----
  ratMo: ['Trời ơi cua sổng chậu! Gõ bắt để cô quăng vợt!'],
  ratHit: ['{n} chỉ điểm chuẩn quá, vợt cô úp trúng luôn!', 'Bắt được rồi! Thưởng {n} nồi nước lẩu!', 'Vợt của cô bách phát bách trúng! Cảm ơn {n}!'],
  ratHut: ['Hụt mất! Mai cô mua cái vợt to hơn!', 'Cua ăn mà không trả tiền luôn trời!'],
  ratXong: ['Bắt hết cua rồi! Cả quán ăn tiếp nào!'],
  singMo: ['Nghệ sĩ múa mì tới rồi! Gõ nhảy để quẩy cùng nha!'],
  singVui: ['Múa hay nhảy đẹp, cô cho mỗi đứa nồi nước lẩu!'],
  singNhat: ['Mì chưa rớt sợi nào, vui quá trời!'],
  hotMo: ['{n} ăn trúng lẩu siêu cay! Gõ nước để cứu!'],
  hotCuu: ['{n} cứu {q} kịp lúc! Cô tặng hai đứa nồi nước lẩu!'],
  hotHet: ['Hết cay rồi hả? Lần sau cô bớt ớt!'],
  boyMo: ['Boy phố tới làm ồn kìa! Cả nhà thả tim để hai anh đi giùm cô nha!'],
  boyWin: ['Boy phố đi rồi! Cảm ơn cả nhà thả tim giúp quán!'],
  boyVe: ['Hai anh về rồi, cả nhà ăn tiếp nha!'],
  raidMo: ['Trật tự tới! Cả nhà thả tim xin chú bỏ qua cho quán đi!'],
  raidWin: ['Dạ con cảm ơn chú! Cảm ơn cả nhà thả tim xin giùm quán!'],
  raidThua: ['Chạy đi bà con ơi! Ôm ghế chạy!'],
  raidXong: ['Êm rồi, quay lại ăn tiếp đi mấy đứa!'],
  rain: ['Mưa rồi bà con ơi, ngồi nép vào bạt, ăn lẩu nóng cho ấm!'],
  // ----- mời giỏ hàng -----
  gio: ['Cả nhà ơi, thèm {m} thì bấm vào giỏ hàng góc dưới màn hình ủng hộ cô nha!', 'Ngồi quán mà buồn miệng thì mở giỏ hàng, có {m} cho cả nhà đó!', 'Cô có để {m} trong giỏ hàng, ai thích thì bấm vào mua ủng hộ cô với!', 'Xem live mà đói bụng quá thì bấm giỏ hàng, rinh {m} về nhà ăn nha!', 'Ai chưa ghé giỏ hàng thì bấm vào xem thử {m} nha, cô cảm ơn cả nhà!', 'Bà con ơi, giỏ hàng ở góc dưới màn hình đó, bấm vào có {m} liền!', 'Cảm ơn cả nhà đã ghé quán! Tiện tay bấm giỏ hàng xem {m} giúp cô nha!'],
  // ----- đố vui tặng nồi nước lẩu (câu đố ở bảng DO bên dưới) -----
  doMo: ['Cô đố cả nhà, đúng có nồi nước lẩu!', 'Đố vui tặng nồi nước lẩu nha!'],
  dung: ['Đúng rồi! Cô tặng {n} nồi nước lẩu!', '{n} trả lời đúng rồi, nồi nước lẩu của con đây!', 'Chính xác! Thưởng {n} nồi nước lẩu nha!'],
  cham: ['{n} cũng đúng mà chậm một chút, chờ câu sau nha!'],
  sai: ['Chưa đúng {n} ơi, đoán lại đi con!', '{n} đoán gần đúng rồi, thử lại nha!']
};
// ĐỐ VUI. q: câu đố, r: đáp án (dò trên chữ không dấu, có dấu cách hai đầu), a: câu cô nói khi hết giờ. Thêm câu mới: chép 1 dòng rồi sửa
const DO = [
  { q: 'Con gì đập thì sống, không đập thì chết?', r: /(trai|con|qua) tim |^ tim $/, a: 'Hết giờ! Đáp án là trái tim nha!' },
  { q: 'Con đường nào dài nhất?', r: /duong doi/, a: 'Hết giờ! Đáp án là đường đời nha!' },
  { q: 'Bệnh gì mà bác sĩ phải bó tay?', r: /gay (xuong )?tay/, a: 'Hết giờ! Đáp án là gãy tay nha!' },
  { q: 'Cái gì của mình mà người khác xài nhiều hơn?', r: /cai ten |^ ten $|ten (cua )?minh/, a: 'Hết giờ! Đáp án là cái tên nha!' },
  { q: 'Lịch nào dài nhất?', r: /lich su/, a: 'Hết giờ! Đáp án là lịch sử nha!' },
  { q: 'Xã nào đông dân nhất?', r: /xa hoi/, a: 'Hết giờ! Đáp án là xã hội nha!' },
  { q: 'Quần nào rộng nhất?', r: /quan dao/, a: 'Hết giờ! Đáp án là quần đảo nha!' },
  { q: 'Hoa gì biết đi, biết nói, biết cười?', r: /hoa hau|hoa khoi/, a: 'Hết giờ! Đáp án là hoa hậu nha!' },
  { q: 'Núi nào bị chặt ra từng khúc?', r: /thai son/, a: 'Hết giờ! Đáp án là núi Thái Sơn nha!' },
  { q: 'Cái gì càng lau thì càng ướt?', r: / khan |gie lau/, a: 'Hết giờ! Đáp án là cái khăn nha!' },
  { q: 'Mua về thì đen, dùng thì đỏ, bỏ đi thì xám?', r: /(cuc|hon|cai|la) than |^ than |than (cui|da|hoa|to ong) /, a: 'Hết giờ! Đáp án là cục than nha!' },
  { q: 'Cái gì có cổ mà không có đầu?', r: /(cai|chiec|la) ao |^ ao $| chai |binh hoa|cai (binh|lo) /, a: 'Hết giờ! Đáp án là cái áo nha!' },
  { q: 'Cái gì có răng mà không biết cắn?', r: / luoc |cai cua /, a: 'Hết giờ! Đáp án là cái lược nha!' },
  { q: 'Cái gì càng thắp càng ngắn?', r: /(cay|den) (nen|nhang|huong) |^ (la )?(nen|nhang|huong) $/, a: 'Hết giờ! Đáp án là cây nến nha!' },
  { q: 'Con gì đi đâu cũng cõng nhà theo?', r: / oc |con rua |^ rua $/, a: 'Hết giờ! Đáp án là con ốc sên nha!' },
  { q: 'Quả gì không ai ăn mà ai cũng giành nhau đá?', r: /(qua|trai|^) (bong|banh|cau) /, a: 'Hết giờ! Đáp án là quả bóng nha!' },
  { q: 'Cái gì đi lên đi xuống mà vẫn nằm yên một chỗ?', r: /cau thang|bac thang/, a: 'Hết giờ! Đáp án là cầu thang nha!' },
  { q: 'Cái gì lúc nào cũng sắp tới mà không bao giờ tới?', r: /ngay mai|tuong lai/, a: 'Hết giờ! Đáp án là ngày mai nha!' },
  { q: 'Cầu gì bảy màu mà không ai đi qua được?', r: /cau vong/, a: 'Hết giờ! Đáp án là cầu vồng nha!' },
  { q: 'Con sông nào không có một giọt nước?', r: /ban do/, a: 'Hết giờ! Đáp án là con sông trên bản đồ nha!' },
  { q: 'Con gì hai càng tám cẳng, cả đời bò ngang?', r: /con cua |^ (la )?cua $|con (ghe|cay) /, a: 'Hết giờ! Đáp án là con cua nha!' },
  { q: 'Bỏ ngoài nướng trong, ăn ngoài bỏ trong là gì?', r: / bap |(trai|qua|cay|bap) ngo |^ ngo $/, a: 'Hết giờ! Đáp án là bắp ngô nha!' },
  { q: 'Vừa bằng hạt đỗ mà ăn giỗ cả làng?', r: / ruoi /, a: 'Hết giờ! Đáp án là con ruồi nha!' },
  { q: 'Cái gì mình cười nó cũng cười, mình khóc nó cũng khóc?', r: / guong |cai kieng /, a: 'Hết giờ! Đáp án là cái gương nha!' }
];
// rút câu không lặp lại cho tới khi nói hết cả nhóm
const TUI = {};
function noi(k, o = {}, i) {
  const L = NOI[k]; if (i === undefined) { let t = TUI[k]; if (!t || !t.length) { t = L.map((_, j) => j); for (let j = t.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [t[j], t[r]] = [t[r], t[j]]; } if (t.length > 1 && t[t.length - 1] === TUI[k + '_']) t.unshift(t.pop()); TUI[k] = t; } i = t.pop(); TUI[k + '_'] = i; }
  return L[i].replace(/\{(\w)\}/g, (_, c) => o[c]);
}
