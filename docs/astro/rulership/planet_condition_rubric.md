# Rubric chấm điểm tình trạng hành tinh theo rulership (v1)

> Dựa trên: Demetra George, *Ancient Astrology Vol. I*, Chương 14–18
> Liên quan: [triplicity_and_bound_rulerships.md](triplicity_and_bound_rulerships.md), [bound_lord_quality_charts.md](bound_lord_quality_charts.md), [judgment_and_sect.md](judgment_and_sect.md)
> Phạm vi: **chỉ hạng mục rulership theo cung** (Chương 18). Chưa tính solar phase, nhà góc/cadent, aspect với sao tốt/xấu, v.v.

---

## 0. Triết lý của rubric

Tác giả khuyên **không** quy mọi thứ thành một con số như hệ điểm Trung cổ, vì "nghệ thuật chiêm tinh nằm ở nghệ thuật phán đoán". Rubric này vì vậy có **hai tầng**:

1. **Điểm nền (baseline):** tính theo tiêu chí rõ ràng, ra một **điểm chữ gợi ý**.
2. **Điều chỉnh phán đoán:** được phép nâng hoặc hạ **tối đa 1 bậc**, nhưng **phải ghi lý do**, đúng như cách tác giả công khai sự phân vân của mình.

Rubric đã được **hiệu chỉnh trên 14 hành tinh** trong Lá số I và II của sách: 8 trùng khớp, 6 lệch một bậc, không hành tinh nào lệch quá một bậc (mục 7).

---

## 1. Dữ liệu đầu vào

| Cần biết | Cách xác định |
|---|---|
| Cung và độ của 7 hành tinh | Từ lá số |
| Sect của lá số (ngày/đêm) | Mặt Trời trên hay dưới đường Asc–Dsc |
| Đội của Thủy tinh | Sao mai (đứng trước Mặt Trời) → đội ngày; sao hôm → đội đêm |
| Đội của các hành tinh khác | Ngày: ☉ ♃ ♄. Đêm: ☽ ♀ ♂ |

---

## 2. Cấu trúc điểm

```
TỔNG = Σ (điểm ô chủ × trọng số)   ← 4 ô: domicile, exaltation, triplicity, bound
     + Debility                    ← detriment / fall
     + Bonus                       ← mutual reception có aspect
     + Modifier                    ← bản chất hành tinh, phe được ưu ái
```

### 2.1. Bốn ô chủ và trọng số

| Ô | Chủ của ô | Trọng số | Lý do |
|---|---|---|---|
| **Domicile** | Domicile lord của cung | **×3** | Nguồn tài nguyên chính. Tác giả nhấn mạnh nhất ("tấm séc qua bưu điện") |
| **Exaltation** | Exaltation lord của cung (nếu có) | ×1 | Danh dự |
| **Triplicity** | Triplicity lord **đang trực** (chủ ngày nếu lá số ngày, chủ đêm nếu lá số đêm) | ×1 | Cộng đồng ủng hộ |
| **Bound** | Bound lord của độ (bảng Ai Cập, nhớ quy tắc làm tròn) | ×1 | Luật lệ, tự chủ |

### 2.2. Chấm điểm một ô

**Trường hợp A: hành tinh là chủ của chính ô đó → +6**
(Ví dụ: Mặt Trời ở Sư Tử thì ô domicile = +6 × 3 = **+18**.)

**Trường hợp B: ô trống (cung không có exaltation lord) → 0**

**Trường hợp C: chủ là hành tinh khác → Điểm ô = Bản chất + Tầm nhìn + Trạng thái**

**(a) Bản chất × quan hệ đồng phe** (đồng phe = chủ và hành tinh cùng đội):

| Chủ là | Đồng phe | Không đồng phe |
|---|---|---|
| Sao tốt (♃ ♀) | **+2** | **+1** |
| Thủ lĩnh (☉ ☽) | **+2** | **0** |
| Thủy tinh (☿) | **+1** | **0** |
| Sao xấu (♂ ♄) | **0** | **−1** |

Ghi nhớ: chủ có điểm (a) ≥ 1 là chủ **thân thiện**, = 0 là **trung tính**, < 0 là **thù địch**.

**(b) Tầm nhìn** (whole sign, đếm từ cung của chủ đến cung của hành tinh):

| Quan hệ cung | Chủ thân thiện (a ≥ 1) | Chủ trung tính (a = 0) | Chủ thù địch (a < 0) |
|---|---|---|---|
| Cùng cung, sextile, trine | +1 | +1 | 0 |
| Square, opposition | +1 | 0 | **−1** (đối đầu) |
| **Aversion** (cách 2, 6, 8, 12 cung) | −1 | −1 | −1 |

**Ngoại lệ của aversion:** nếu chủ **cai quản cả hai cung** (đang ở domicile của chính nó và cũng là domicile lord của cung có hành tinh), thì aversion **= 0**. Ví dụ: Kim tinh ở Thiên Bình làm chủ Mộc tinh ở Kim Ngưu (Lá số II).

**(c) Trạng thái của chủ:**

| Chủ đang | Điểm |
|---|---|
| Ở domicile hoặc exaltation của nó, **và** là chủ thân thiện (a ≥ 1) | **+1** |
| Ở detriment hoặc fall, **và không có** ô nào là của chính nó | **−1** |
| Các trường hợp khác | 0 |

> Lý do: chủ mạnh chỉ **chia sẻ** khi thân thiện. Chủ bị detriment/fall nhưng vẫn có quyền tự chủ ở đâu đó (ví dụ Mộc tinh detriment nhưng ở bound của chính mình) thì vẫn đủ sức, nên không trừ.

**(d) Chủ trùng lặp:** nếu **cùng một hành tinh** làm chủ nhiều ô, chỉ tính đầy đủ **ô có trọng số cao nhất**. Mỗi ô lặp thêm chỉ được **+1** (nếu điểm ô dương), **−1** (nếu âm), hoặc 0.

> Lý do: tác giả coi việc một chủ nắm nhiều ô là **tập trung**, không phải cộng dồn ("nhiều sức mạnh tiềm năng, nhưng có thể không thành", Mặt Trăng Lá số II).

### 2.3. Debility

| Tình trạng | Điểm |
|---|---|
| Detriment | **−3** |
| Fall | **−3** |

### 2.4. Bonus

| Tình trạng | Điểm |
|---|---|
| Mutual reception (domicile ↔ domicile, hoặc domicile ↔ exaltation) **và có aspect** | **+1** |
| Mutual reception nhưng ở aversion | 0 (chỉ dùng cho ngoại lệ aversion ở 2.2b nếu thỏa) |

### 2.5. Modifier

| Tình trạng | Điểm |
|---|---|
| Hành tinh là **sao xấu** (♂ ♄) | **−1** ("cái xấu nhẹ đi" nhưng vẫn là sao xấu) |
| Hành tinh thuộc **phe đang được ưu ái** | **+1** (xem trước Chương 19; có thể tắt khi chỉ muốn xét rulership thuần) |

---

## 3. Quy đổi điểm chữ

| Tổng | Điểm | Ý nghĩa |
|---|---|---|
| ≥ 22 | **A+** | Gần như không thể tốt hơn: nhiều rulership của chính nó, chủ đồng phe và nhìn thấy nó |
| 18 → 21 | **A** | Rất mạnh |
| 15 → 17 | **A-** | Mạnh, có một điểm trừ nhỏ |
| 10 → 14 | **B+** | Khá tốt, điểm yếu được bù |
| 6 → 9 | **B** | Khá |
| 3 → 5 | **B-** | Trung bình khá: có tài nguyên nhưng thiếu kết nối |
| 1 → 2 | **C+** | Trung bình: nhiều tiềm năng nhưng khó thành hiện thực |
| −1 → 0 | **C** | Chật vật |
| −5 → −2 | **C-** | Rất chật vật |
| −8 → −6 | **D+** | Xấu |
| ≤ −9 | **D** | Rất xấu: không được chiếu tới, ở nhà của chủ thù địch, đang detriment/fall |

---

## 4. Điều chỉnh phán đoán (±1 bậc, bắt buộc ghi lý do)

Những tình huống tác giả đã điều chỉnh, hoặc rubric chưa bắt được:

| Tình huống | Hướng điều chỉnh |
|---|---|
| Hành tinh **không có ô nào của chính nó** dù các chủ rất tốt | Có thể hạ 1 bậc (tác giả coi trọng tự chủ, ví dụ Thủy tinh Lá số I) |
| Sao xấu điểm cao, gần bằng sao tốt | Cân nhắc giữ dưới sao tốt (Thổ vs Mộc ở Lá số I) |
| Một chủ duy nhất là sao xấu thù địch nắm **mọi ô** | Đừng hạ quá sâu: hành tinh vẫn còn tài nguyên của cung (Mặt Trời Lá số II, tác giả cho C) |
| Có trine/sextile với chủ trung tính (☿, thủ lĩnh khác phe) | Có thể nâng nhẹ ("helpful trine", Thủy tinh Lá số II) |
| Hai hành tinh có vấn đề khác nhau nhưng tổng tương đương | Có thể cho bằng nhau (Kim và Hỏa Lá số I) |

**Quy tắc vàng:** nếu điều chỉnh, ghi **một câu lý do**. Giống code review: lập luận quan trọng hơn con số.

---

## 5. Quy trình chấm từng hành tinh (checklist)

- [ ] **1.** Ghi cung, độ, đội (ngày/đêm) của hành tinh.
- [ ] **2.** Tra 4 chủ: domicile, exaltation, triplicity (đang trực), bound.
- [ ] **3.** Với mỗi chủ khác hành tinh: (a) bản chất × đồng phe → (b) tầm nhìn → (c) trạng thái của chủ.
- [ ] **4.** Áp quy tắc chủ trùng lặp.
- [ ] **5.** Nhân trọng số, cộng lại.
- [ ] **6.** Trừ detriment/fall.
- [ ] **7.** Cộng bonus mutual reception (nếu có aspect).
- [ ] **8.** Cộng modifier (sao xấu −1, phe được ưu ái +1).
- [ ] **9.** Quy đổi điểm chữ.
- [ ] **10.** Điều chỉnh ±1 bậc nếu cần, kèm lý do.

---

## 6. Ví dụ chấm chi tiết

### Ví dụ 1: Hỏa tinh 12°21' Cự Giải, Lá số II (đêm) → B+

| Ô | Chủ | (a) Bản chất × phe | (b) Tầm nhìn | (c) Trạng thái | Điểm ô | × | Đóng góp |
|---|---|---|---|---|---|---|---|
| Domicile | ☽ Nhân Mã | Thủ lĩnh, đồng phe: +2 | Nhân Mã → Cự Giải: aversion −1 | 0 | +1 | ×3 | **+3** |
| Exaltation | ♃ Kim Ngưu | Sao tốt, khác phe: +1 | Kim Ngưu → Cự Giải: sextile +1 | 0 | +2 | ×1 | **+2** |
| Triplicity | ♂ chính nó | — | — | — | +6 | ×1 | **+6** |
| Bound | ♀ Thiên Bình | Sao tốt, đồng phe: +2 | Thiên Bình → Cự Giải: square +1 | Domicile, thân thiện: +1 | +4 | ×1 | **+4** |

- Tổng ô: 3 + 2 + 6 + 4 = **15**
- Debility: fall **−3**
- Modifier: sao xấu −1, phe đêm được ưu ái +1 → **0**
- **Tổng = 12 → B+**. Tác giả cho **B**: trừ cho fall và aversion với domicile lord, cộng lại cho triplicity. Lệch 1 bậc, chấp nhận được.

### Ví dụ 2: Mặt Trăng 25°36' Bạch Dương, Lá số I (ngày) → C-

| Ô | Chủ | (a) | (b) | (c) | Điểm ô | × | Đóng góp |
|---|---|---|---|---|---|---|---|
| Domicile | ♂ Xử Nữ | Sao xấu, đồng phe: 0 | Xử Nữ → Bạch Dương: aversion −1 | 0 | −1 | ×3 | **−3** |
| Exaltation | ☉ Sư Tử | Thủ lĩnh, khác phe: 0 | Trine +1 | Mạnh nhưng không thân thiện: 0 | +1 | ×1 | **+1** |
| Triplicity | ☉ (trùng) | | | | +1 | dup | **+1** |
| Bound | ♄ Nhân Mã | Sao xấu, khác phe: −1 | Trine, nhưng chủ thù địch: 0 | 0 | −1 | ×1 | **−1** |

- Tổng ô: −3 + 1 + 1 − 1 = **−2**
- Debility 0. Modifier: không phải sao xấu, không thuộc phe được ưu ái → 0
- **Tổng = −2 → C-** ✔ trùng với tác giả.

---

## 7. Bảng hiệu chỉnh: rubric so với tác giả

| Lá số | Hành tinh | Tổng | Rubric | Tác giả | Lệch |
|---|---|---|---|---|---|
| I | ☉ Sư Tử | +28 | A+ | A+ | 0 |
| I | ♄ Nhân Mã | +19 | A | A- | 1 |
| I | ☿ Sư Tử | +17 | A- | B+ | 1 |
| II | ♀ Thiên Bình | +16 | A- | A- | 0 |
| II | ♂ Cự Giải | +12 | B+ | B | 1 |
| I | ♃ Song Tử | +10 | B+ | B+ | 0 |
| II | ♃ Kim Ngưu | +5 | B- | B- | 0 |
| II | ♄ Kim Ngưu | +3 | B- | B- | 0 |
| II | ☿ Bọ Cạp | +3 | B- | C+ | 1 |
| I | ♀ Song Tử | +1 | C+ | C | 1 |
| II | ☽ Nhân Mã | +1 | C+ | C+ | 0 |
| I | ♂ Xử Nữ | −1 | C | C | 0 |
| I | ☽ Bạch Dương | −2 | C- | C- | 0 |
| II | ☉ Bọ Cạp | −5 | C- | C | 1 |

**Kết quả:** 8/14 trùng khớp, 6/14 lệch 1 bậc, 0 lệch từ 2 bậc trở lên.

**Các chỗ lệch và cách điều chỉnh theo mục 4:**
- **☿ Lá số I** (A- so với B+): không có ô nào của chính nó → hạ 1 bậc thì khớp.
- **♄ Lá số I** (A so với A-): sao xấu nên giữ dưới mức "rất mạnh" → hạ 1 bậc thì khớp.
- **☉ Lá số II** (C- so với C): vẫn còn tài nguyên của cung, đừng hạ quá sâu → nâng 1 bậc thì khớp.
- **☿ Lá số II** (B- so với C+): toàn sao xấu làm chủ → tác giả hạ. Rubric đã cho trine với Hỏa tinh trung tính +1; có thể hạ 1 bậc.
- **♂ Lá số II, ♀ Lá số I**: chênh nhỏ, thuộc vùng phân vân của chính tác giả.

---

## 8. Giới hạn của rubric

1. **Hiệu chỉnh trên ít dữ liệu** (14 hành tinh, 2 lá số). Khi gặp lá số mới, nếu thấy kết quả vô lý thì **ưu tiên phán đoán**, rồi ghi lại để chỉnh rubric (v2).
2. **Chỉ xét rulership theo cung.** Chưa tính:
   - solar phase (ví dụ Thủy tinh Lá số I cách Mặt Trời chưa tới 3°, đang bị thiêu đốt/combust);
   - vị trí nhà (góc, succedent, cadent);
   - aspect với sao tốt/xấu ngoài các chủ;
   - tốc độ, nghịch hành.
3. **Thủy tinh luôn khó**: trung tính, đổi phe theo pha. Rubric đã cho nó điểm riêng (+1/0) nhưng vẫn nên đọc thêm ngữ cảnh.
4. **Hai lăng kính sect:** rubric dùng **quan hệ đồng phe** (lăng kính 2) cho các chủ, và **phe được ưu ái** (lăng kính 1) chỉ ở modifier. Đây là cách gần nhất với cách tác giả làm ở Chương 18.

---

## 9. Phiếu chấm (template)

Lá số: ______ Sect: ☐ Ngày ☐ Đêm Thủy tinh: ☐ Sao mai (ngày) ☐ Sao hôm (đêm)

| Hành tinh | Cung, độ | Đội | Domicile (×3) | Exaltation (×1) | Triplicity (×1) | Bound (×1) | Debility | Bonus | Modifier | Tổng | Điểm nền | Điều chỉnh + lý do | Điểm cuối |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ☉ | | | | | | | | | | | | | |
| ☽ | | | | | | | | | | | | | |
| ☿ | | | | | | | | | | | | | |
| ♀ | | | | | | | | | | | | | |
| ♂ | | | | | | | | | | | | | |
| ♃ | | | | | | | | | | | | | |
| ♄ | | | | | | | | | | | | | |

**Ghi cho mỗi ô:** `chủ | a | b | c = điểm ô`. Ví dụ: `♀ | +2 | sq +1 | +1 = +4`.

---

## 10. Bảng tra nhanh

| Cung | Domicile | Exaltation | Fall của | Detriment của | Triplicity (ngày / đêm) |
|---|---|---|---|---|---|
| Bạch Dương | ♂ | ☉ | ♄ | ♀ | ☉ / ♃ |
| Kim Ngưu | ♀ | ☽ | — | ♂ | ♀ / ☽ |
| Song Tử | ☿ | — | — | ♃ | ♄ / ☿ |
| Cự Giải | ☽ | ♃ | ♂ | ♄ | ♀ / ♂ |
| Sư Tử | ☉ | — | — | ♄ | ☉ / ♃ |
| Xử Nữ | ☿ | ☿ | ♀ | ♃ | ♀ / ☽ |
| Thiên Bình | ♀ | ♄ | ☉ | ♂ | ♄ / ☿ |
| Bọ Cạp | ♂ | — | ☽ | ♀ | ♀ / ♂ |
| Nhân Mã | ♃ | — | — | ☿ | ☉ / ♃ |
| Ma Kết | ♄ | ♂ | ♃ | ☽ | ♀ / ☽ |
| Bảo Bình | ♄ | — | — | ☉ | ♄ / ☿ |
| Song Ngư | ♃ | ♀ | ☿ | ☿ | ♀ / ♂ |

*Bảng bound Ai Cập: xem `triplicity_and_bound_rulerships.md`, mục 9.*

**Aspect whole sign** (đếm từ cung của chủ đến cung của hành tinh, tính cả cung xuất phát):

| Số cung | Aspect |
|---|---|
| 1 | Cùng cung (co-presence) |
| 3, 11 | Sextile |
| 4, 10 | Square |
| 5, 9 | Trine |
| 7 | Opposition |
| 2, 6, 8, 12 | **Aversion** |
