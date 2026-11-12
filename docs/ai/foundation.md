# AI Engineering, Chương 1: từ language model tới AI engineering

Ghi chú tổng hợp từ *AI Engineering* (Chip Huyen), Chương 1: "From Language Models to Large Language Models", "From Large Language Models to Foundation Models", "From Foundation Models to AI Engineering" và phần mở đầu "Foundation Model Use Cases", kèm phân tích, ví dụ và các phần hỏi đáp.

**Mục lục**
- Phần A. Language model, token và completion (mục 1–5)
- Phần B. Founda tion model và multimodal (mục 6–8)
- Phần C. Điều chỉnh model và AI engineering (mục 9–13)
- Phần D. Hỏi đáp: model đọc ảnh, phân loại model, embedding, prompt và finetune (mục 14–17)
- Phần E. Tình huống thực tế: AI hỗ trợ luận giải lá số chiêm tinh (mục 18–19)

---

# Phần A. Language model, token và completion

## 1. Language model là gì

Language model **mã hóa thông tin thống kê về một hoặc nhiều ngôn ngữ**: một từ có khả năng xuất hiện bao nhiêu trong một ngữ cảnh. Với "My favorite color is __", model hiểu tiếng Anh sẽ đoán "blue" thường xuyên hơn "car". Language model chỉ lớn được tới quy mô ngày nay nhờ **self-supervision**.

![Model chấm xác suất cho từng từ tiếp theo](images/01-xac-suat-tu-tiep-theo.png)

- Sherlock Holmes (*The Adventure of the Dancing Men*, 1905) giải mã hình người que vì chữ phổ biến nhất trong tiếng Anh là **E**.
- Claude Shannon, bài báo năm 1951 *Prediction and Entropy of Printed English*, đưa ra khái niệm **entropy** (đo mức độ khó đoán của từ tiếp theo), vẫn dùng tới nay.
- Trước đây một model làm việc với một ngôn ngữ; nay một model xử lý được nhiều ngôn ngữ.

## 2. Token

Đơn vị cơ bản là **token**: ký tự, từ, hoặc một phần của từ. Tách văn bản thành token gọi là **tokenization**; tập token model dùng được là **vocabulary** (Mixtral 8x7B: 32.000; GPT-4: 100.256).

![Tokenization](images/02-tokenization.png)

![Cân bằng giữa ký tự và từ](images/03-ky-tu-token-tu.png)

![Vì sao kỹ sư backend cần đếm token](images/04-token-va-ky-su.png)

- Con số "1 token ≈ ¾ từ" là cho tiếng Anh; tiếng Việt có dấu thường tốn nhiều token hơn cho cùng nội dung.
- Mỗi hãng có tokenizer riêng. Tự đo với tokenizer của OpenAI:

```python
import tiktoken
enc = tiktoken.get_encoding("cl100k_base")
for s in ["I can't wait to build awesome AI applications", "Tôi rất háo hức xây dựng ứng dụng AI"]:
    ids = enc.encode(s)
    print(len(ids), [enc.decode([i]) for i in ids])
```

## 3. Masked và autoregressive

![Hai loại language model](images/05-masked-vs-autoregressive.png)

![Masked và autoregressive](images/06-so-sanh-hai-loai.png)

Trong sách, "language model" nghĩa là **autoregressive model**.

![Autoregressive sinh văn bản thế nào](images/07-sinh-tung-token.png)

Response time của LLM tăng theo độ dài câu trả lời; nhiều API cho **stream** từng token về client.

## 4. Generative AI và completion machine

- Đầu ra **mở**: từ vocabulary hữu hạn ghép ra vô số câu → **generative AI**.
- Language model là **completion machine**: "To be or not to be" → ", that is the question."
- Completion là **dự đoán theo xác suất, không đảm bảo đúng** (hallucination).

![Nhiều tác vụ diễn đạt được thành completion](images/08-moi-tac-vu-la-completion.png)

![Completion không giống hội thoại](images/09-base-vs-chat.png)

![Chat thực ra cũng là completion](images/10-chat-template.png)

## 5. Mọi phản hồi của model đều là completion

![Bạn thấy model đang... và thực chất là](images/12-moi-thu-la-completion.png)

**"Hành động" của agent cũng chỉ là chữ:** model viết ra yêu cầu gọi tool; **code của bạn** đọc, thực thi, rồi dán kết quả vào văn bản để model viết tiếp.

![Hành động của agent cũng chỉ là chữ](images/11-tool-call-loop.png)

```python
messages = [{"role": "user", "content": "Hóa đơn INV-102 đã thanh toán chưa?"}]
while True:
    reply = llm.complete(messages)                  # model chỉ sinh văn bản
    if reply.tool_call:
        result = run_tool(reply.tool_call)          # CODE CỦA BẠN mới thực thi
        messages += [reply, {"role": "tool", "content": result}]
        continue
    break
```

- Quyền hạn nằm ở code của bạn: validate tham số, kiểm tra phân quyền (RBAC, tenant).
- JSON hay code do model viết có thể sai: parse và kiểm tra như input bên ngoài.
- "Chỉ là completion" là mô tả **cơ chế**; muốn đoán đúng token tiếp theo, model phải học rất nhiều.

---

# Phần B. Foundation model và multimodal

## 6. Từ LLM tới foundation model

- Language model **chỉ giới hạn ở chữ**, trong khi con người cảm nhận thế giới bằng nhiều giác quan.
- Language model đang được mở rộng sang nhiều **modality**: GPT-4V, Claude 3 hiểu ảnh và chữ; một số model hiểu video, 3D, cấu trúc protein.
- Gọi Gemini, GPT-4V là **foundation model** chính xác hơn LLM. *Foundation* nói lên tầm quan trọng của chúng và việc có thể **xây tiếp lên trên** cho nhiều nhu cầu.

![Trước foundation model: AI chia ngành theo loại dữ liệu](images/13-chia-nganh-theo-du-lieu.png)

**Multimodal model** làm việc với hơn một loại dữ liệu; loại có khả năng sinh nội dung gọi là **LMM**. Language model đoán token tiếp theo dựa trên token chữ; multimodal model dựa trên **cả token chữ lẫn token ảnh**.

![Multimodal model đoán token tiếp theo](images/14-multimodal-token.png)

Ví dụ với backend: ảnh hóa đơn → JSON các trường; ảnh chụp lỗi → giải thích; biểu đồ Grafana → "đỉnh latency lúc nào?".

## 7. CLIP và embedding

- Self-supervision cũng áp dụng cho multimodal. CLIP (OpenAI, 2021) dùng **natural language supervision**: lấy các cặp (ảnh, chữ) vốn đi cùng nhau trên internet.
- Bộ dữ liệu **400 triệu cặp**, gấp **400 lần ImageNet**, không tốn chi phí gán nhãn. CLIP là model đầu tiên tổng quát hóa cho nhiều tác vụ phân loại ảnh **không cần huấn luyện thêm**.
- **CLIP không phải generative model** mà là **embedding model**: sinh embedding chung cho chữ và ảnh. Embedding là **vector cố gắng nắm bắt ý nghĩa của dữ liệu gốc**.
- Multimodal embedding model là xương sống của Flamingo, LLaVA, Gemini.
- Trong sách, **foundation model** gồm cả LLM lẫn LMM.

```python
query_vec = embed_text("hóa đơn tiền điện")
results = db.fetch("""
    SELECT id, file_url FROM receipts
    ORDER BY image_embedding <-> $1      -- pgvector: sắp theo khoảng cách
    LIMIT 10
""", query_vec)
```

## 8. Từ model chuyên biệt tới model đa năng

- Trước đây: model phân tích cảm xúc không dịch được, và ngược lại.
- Foundation model nhờ quy mô và cách huấn luyện **làm được rất nhiều tác vụ** ngay khi lấy về, và vẫn có thể tinh chỉnh cho một việc cụ thể.
- Benchmark **Super-NaturalInstructions** (Wang và cộng sự, 2022) liệt kê hàng chục loại tác vụ: dịch, hỏi đáp, chạy chương trình, phân tích cảm xúc, tóm tắt, chuyển chữ thành code...

| Trước | Bây giờ |
|---|---|
| Model phân loại ticket: thu thập hàng chục nghìn ticket gán nhãn, huấn luyện riêng | Một LLM + prompt "phân loại vào: billing, bug, feature_request" |
| Thêm tóm tắt ticket: thêm một model khác | Cùng LLM, đổi prompt |

---

# Phần C. Điều chỉnh model và AI engineering

## 9. Ba kỹ thuật điều chỉnh model

Ví dụ trong sách: sinh mô tả sản phẩm cho nhà bán lẻ. Model lấy về dùng ngay viết đúng nhưng **không đúng giọng thương hiệu**, có khi đầy câu chữ quảng cáo sáo rỗng.

![Ba kỹ thuật điều chỉnh model](images/21-ba-ky-thuat.png)

```python
# 1. Prompt engineering
prompt = f"""Viết mô tả sản phẩm: ngắn, thân thiện, không dùng "tuyệt vời", "đỉnh cao".
Ví dụ: Bình giữ nhiệt 500ml: "Giữ cà phê nóng tới giờ họp chiều. Vừa túi, khỏi lo đổ."
Sản phẩm: {product_name}"""

# 2. RAG
reviews = search_reviews(product_id, top_k=5)
prompt = f"Dựa trên các đánh giá thật sau:\n{reviews}\nViết mô tả cho {product_name}."

# 3. Finetuning: dữ liệu cặp (đầu vào, đầu ra mong muốn) rồi huấn luyện thêm
training_data = [{"input": "Bình giữ nhiệt 500ml", "output": "Giữ cà phê nóng tới giờ họp chiều..."}]
```

**Liên hệ DDIA:** kho tra cứu của RAG là **dữ liệu dẫn xuất**; dữ liệu gốc đổi thì phải cập nhật index.

## 10. Buy or build

- Điều chỉnh model có sẵn dễ hơn rất nhiều so với xây từ đầu: **10 ví dụ và một cuối tuần** so với **1 triệu ví dụ và sáu tháng**.
- Foundation model giúp ứng dụng AI **rẻ hơn** và **ra thị trường nhanh hơn**.
- Model chuyên biệt vẫn có lợi: **nhỏ hơn, nhanh hơn, rẻ hơn** khi chạy.

| Tình huống | Hướng hợp lý |
|---|---|
| Phân loại vài trăm email nội bộ mỗi ngày | Gọi API LLM có sẵn |
| Phân loại 50 triệu tin nhắn mỗi ngày, cần dưới 20 ms | Model nhỏ chuyên biệt tự host |

## 11. AI engineering là gì

**AI engineering** là quá trình **xây ứng dụng trên nền foundation model**.

![ML engineering và AI engineering](images/22-ml-vs-ai-engineering.png)

![Ba yếu tố làm AI engineering bùng nổ](images/23-ba-yeu-to.png)

**Yếu tố 1, khả năng đa năng:** làm được nhiều việc hơn, tự động hóa mọi việc cần giao tiếp (email, chăm sóc khách hàng, giải thích hợp đồng), tạo ảnh và video, tạo dữ liệu huấn luyện, viết code.

**Yếu tố 2, đầu tư tăng mạnh:**
- Chi phí AI cho use case của Scribd giảm **hai bậc độ lớn** từ 4/2022 tới 4/2023.
- Goldman Sachs: đầu tư AI có thể gần **100 tỷ USD ở Mỹ**, **200 tỷ USD toàn cầu** vào 2025.
- FactSet: **1/3 S&P 500** nhắc AI trong báo cáo quý 2/2023, gấp 3 lần năm trước.
- WallStreetZen: công ty nhắc AI có cổ phiếu tăng trung bình **4,6%** so với **2,4%**; nhưng **chưa rõ là nhân quả hay chỉ tương quan**.

**Yếu tố 3, rào cản thấp:**
- **Model as a service**: dùng model qua API, không cần tự host.
- Làm ứng dụng với rất ít code: AI viết code giúp, làm việc bằng ngôn ngữ thường.
- Xây foundation model chỉ dành cho tập đoàn lớn, chính phủ, startup nhiều vốn. Sam Altman: cơ hội lớn nhất cho đa số là **điều chỉnh model cho ứng dụng cụ thể**.
- AutoGPT, Stable Diffusion web UI, LangChain, Ollama vượt Bitcoin về sao GitHub trong hai năm. LinkedIn (8/2023): số người thêm từ khóa AI vào hồ sơ tăng trung bình 75% mỗi tháng.

```python
import boto3
bedrock = boto3.client("bedrock-runtime", region_name="ap-southeast-1")
resp = bedrock.converse(
    modelId=MODEL_ID,
    messages=[{"role": "user", "content": [{"text": "Phân loại ticket: 'Không xuất được hóa đơn PDF'"}]}],
)
print(resp["output"]["message"]["content"][0]["text"])
```

## 12. Vì sao gọi là "AI engineering"

- Không chọn **ML engineering**: làm việc với foundation model khác ML truyền thống ở nhiều điểm quan trọng.
- Không chọn các tên **"...Ops"**: trọng tâm là **tinh chỉnh (engineering)** model, không chỉ vận hành.
- Hỏi 20 người đang làm, đa số chọn "AI engineering".

## 13. Phân loại use case

Số ứng dụng gần như vô tận; mỗi tổ chức phân loại một kiểu.

![Mỗi tổ chức phân loại use case một kiểu](images/24-phan-loai-use-case.png)

---

# Phần D. Hỏi đáp

## 14. Model "đọc" ảnh như thế nào

![Model đọc ảnh như thế nào](images/15-model-doc-anh.png)

1. Ảnh là **bảng số**: ảnh 224×224 là khoảng 150.000 con số (3 màu mỗi pixel).
2. Cắt thành mảnh 16×16 → **196 mảnh**.
3. Mỗi mảnh thành một vector (**token ảnh**).
4. Các lớp của model tự học mẫu hình qua hàng triệu ví dụ: cạnh, màu → lông, tai → "mặt mèo".
5. Gắn với chữ: học từ ảnh có nhãn (ImageNet), hoặc kiểu CLIP từ 400 triệu cặp ảnh–chú thích.

**Gán nhãn ảnh mới với CLIP (zero-shot):** so ảnh với vài câu mô tả, chọn câu gần nhất.

![CLIP zero-shot](images/16-clip-zero-shot.png)

Model chat đọc ảnh: token ảnh ghép với token chữ của câu hỏi, rồi vẫn đoán token chữ tiếp theo.

**Giới hạn:** nhận diện bằng mẫu thống kê; góc chụp lạ, vật hiếm, ảnh bị chỉnh sửa có chủ đích đều có thể làm model đoán sai mà vẫn tự tin.

## 15. Phân loại model

![Các trục phân loại model](images/18-cac-truc-phan-loai-model.png)

Ví dụ Claude: generative, multimodal, autoregressive, đã post-trained, đa năng, đóng, lớn.

## 16. Generative và embedding

![Generative model và embedding model](images/19-generative-vs-embedding.png)

Embedding được **dùng** bằng cách so sánh khoảng cách giữa các vector. Nhưng tách rõ hai phần:
1. **Model** làm việc khó: đặt thứ giống nghĩa **gần nhau** (học qua huấn luyện).
2. **Code của bạn** hoặc vector database làm việc đơn giản: tính khoảng cách, tìm vector gần nhất.

![Không gian embedding](images/17-khong-gian-embedding.png)

```python
import numpy as np

def cosine(a, b):                     # 1 = rất giống, 0 = không liên quan
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

meo, cho, hoa_don = np.array([0.9, 0.1, 0.0]), np.array([0.8, 0.3, 0.1]), np.array([0.0, 0.1, 0.95])
print(cosine(meo, cho))      # ≈ 0,96
print(cosine(meo, hoa_don))  # ≈ 0,01
```

## 17. Prompt engineering khác finetuning ở đâu

**Prompt engineering thay đổi đầu vào; finetuning thay đổi chính model.** Model là hàng tỷ con số (trọng số) quyết định cách viết tiếp.

![Prompt engineering và finetuning thay đổi chỗ nào](images/20-prompt-vs-finetune.png)

| | Prompt engineering | Finetuning |
|---|---|---|
| Thay đổi | Đầu vào mỗi lần gọi | Trọng số của model |
| Hiệu lực | Chỉ lần gọi đó | Lâu dài |
| Cần gì | Hướng dẫn + vài ví dụ | Hàng trăm tới hàng nghìn ví dụ chất lượng cao |
| Đổi ý | Sửa prompt, có hiệu lực ngay | Huấn luyện lại |
| Chi phí | Mỗi lần gọi tốn token cho hướng dẫn dài | Tốn công huấn luyện ban đầu, sau đó prompt ngắn |

**Hình dung:** prompt là dán tờ hướng dẫn mỗi lần giao việc; finetune là cho nhân viên đi đào tạo để thành thói quen; RAG là đưa tài liệu tra cứu.

**Ví dụ chi phí:** 3.000 token hướng dẫn × 100.000 lần gọi/tháng = 300 triệu token chỉ cho phần hướng dẫn. Finetune một lần thì mỗi request chỉ cần một dòng.

**Thường gặp:** luôn thử prompt trước; thiếu thông tin thì RAG; cần phong cách, định dạng ổn định hoặc prompt quá dài thì finetune. Finetune thường **không phải** cách tốt để nạp kiến thức hay thay đổi.

---

# Phần E. Tình huống: AI hỗ trợ luận giải lá số chiêm tinh

## 18. Build hay buy

**Khuyến nghị: buy model, build sản phẩm quanh nó.** Tự huấn luyện model riêng không đáng; model có sẵn đã viết tốt và hiểu kiến thức chiêm tinh phổ biến.

**Nguyên tắc: phần tính toán để code làm, model chỉ luận giải.** Vị trí hành tinh, cung, nhà, góc chiếu là tính toán thiên văn chính xác; dùng thư viện (Swiss Ephemeris qua `pyswisseph`, hoặc `kerykeion`), rồi đưa kết quả có cấu trúc cho model.

![Kiến trúc AI hỗ trợ luận giải lá số](images/25-kien-truc-luan-giai.png)

![Lộ trình theo giai đoạn](images/26-lo-trinh.png)

- Phần vận hành nằm ở **tầng ứng dụng bạn tự xây**; model chỉ là một thành phần qua API, nên có thể **đổi model** mà không viết lại hệ thống.
- **Dữ liệu cá nhân:** ngày giờ, nơi sinh kèm tên là thông tin cá nhân; kiểm tra chính sách dữ liệu của nhà cung cấp, chỉ gửi những gì cần; muốn dùng bài cũ làm dữ liệu thì nên có sự đồng ý của khách và bỏ thông tin định danh.
- **Giữ người trong vòng lặp:** giai đoạn đầu mọi bài nên qua tay bạn.
- **Chi phí ban đầu nhỏ:** mỗi bài vài nghìn token; vài chục khách mỗi tuần thì chi phí API thường không đáng kể.
- Chỉ tính tới **tự host model mở** khi dữ liệu không được rời hạ tầng của bạn, hoặc khối lượng lớn tới mức API đắt hơn tự vận hành GPU.

## 19. Finetune để bài luận giải đúng giọng của bạn

Finetune hợp cho **phong cách và giọng văn**, nhưng "giọng AI" đến từ nhiều thứ hơn.

![Giọng AI đến từ đâu](images/27-dau-hieu-giong-ai.png)

Finetune chữa tốt từ sáo rỗng, bố cục quá đều, cân bằng quá mức. Nội dung chung chung và thiếu bối cảnh là chuyện **thiếu thông tin**, finetune không giải quyết được.

### Bước 0: prompt mạnh và blind test (1–2 ngày)

```text
Bạn viết luận giải lá số theo đúng phong cách của tôi.

Phong cách:
- Xưng "mình", gọi khách là "bạn". Câu ngắn, nói thẳng, có lúc hài hước nhẹ.
- Viết thành đoạn văn liền mạch, KHÔNG dùng tiêu đề hay gạch đầu dòng.
- Dám khẳng định khi lá số cho thấy rõ; không thêm "tuy nhiên" vô cớ.
- Luôn nối luận giải với câu hỏi cụ thể khách đã hỏi.

Không bao giờ dùng: "hành trình", "khám phá bản thân", "năng lượng tích cực",
"vũ trụ gửi tín hiệu", "Tóm lại".

Ba bài mẫu tôi đã viết thật:
<bài 1> ... </bài 1>
<bài 2> ... </bài 2>
<bài 3> ... </bài 3>

Lá số (đã tính sẵn): {chart_json}
Câu hỏi của khách: {question}
Ghi chú buổi trước: {notes}
```

**Blind test:** trộn 5 bài thật với 5 bài AI cho cùng loại lá số, nhờ người quen thuộc phong cách của bạn đoán. Đoán đúng gần hết → cần finetune; đoán như tung đồng xu → prompt đã đủ. Dùng lại bài test này để đánh giá sau mỗi lần finetune.

### Chuẩn bị dữ liệu finetune

- **Số lượng:** thường vài trăm bài để giọng ổn định; có nơi cho bắt đầu từ vài chục.
- **Định dạng:**
  ```json
  {"messages": [
    {"role": "system", "content": "Bạn luận giải lá số theo phong cách của My."},
    {"role": "user", "content": "Lá số: {Mặt Trời: Sư Tử nhà 10, Mặt Trăng: Song Ngư nhà 5, ...}\nCâu hỏi: Năm nay có nên đổi việc không?"},
    {"role": "assistant", "content": "<nguyên văn bài bạn đã viết>"}
  ]}
  ```
- **Quy tắc quan trọng nhất: chỉ dùng bài bạn tự viết thật sự.** Bài AI viết rồi sửa sơ qua sẽ dạy lại model đúng giọng AI.
- **Che thông tin cá nhân**, và **đa dạng** chủ đề, kiểu lá số.

### Finetune ở đâu

![Finetune ở đâu](images/28-noi-finetune.png)

- **Bị khóa vào model nền:** có model mới thì phải finetune lại; bộ dữ liệu sạch mới là tài sản thật.
- **Finetune không làm nội dung đúng hơn:** kiến trúc cuối là **code tính lá số + RAG kiến thức của bạn + model finetune theo giọng bạn**.

### Thu thập dữ liệu ngay từ hôm nay

```text
readings
├── chart_json        (lá số đã tính)
├── question          (câu hỏi của khách)
├── ai_draft          (bản nháp AI, nếu có)
├── final_text        (bản cuối bạn gửi khách)
├── written_by        ("human" hoặc "ai_edited")
└── consent           (khách đồng ý cho dùng ẩn danh)
```

- `written_by = human` là dữ liệu finetune chuẩn nhất.
- Cặp `ai_draft` / `final_text` cho thấy chỗ AI lệch giọng; về sau có kỹ thuật huấn luyện dùng loại dữ liệu "bản tệ, bản tốt" này.

### Bước cuối vẫn là bạn

Những chi tiết chỉ bạn biết (nhắc lại điều khách kể buổi trước, cách ví von quen thuộc) thuyết phục hơn mọi kỹ thuật. Một hướng khác: chủ động nói rằng bạn dùng AI soạn nháp, còn luận giải và kiểm duyệt là của bạn.

---

# Insight tổng hợp

1. **Mọi thứ quy về "đoán token tiếp theo"**, kể cả đọc ảnh và gọi tool.
2. **Token là đơn vị của chi phí, giới hạn và độ trễ**, với cả chữ lẫn ảnh.
3. **AI engineering rất gần với kỹ năng backend:** API, pipeline dữ liệu, timeout, retry, rate limit, cache, đo latency và chi phí. Kiến thức DDIA áp dụng thẳng.
4. **Thứ tự kỹ thuật thường từ rẻ tới đắt:** prompt → RAG → finetune.
5. **Đầu ra xác suất phải được kiểm tra**; quyền thực thi nằm ở code của bạn.
6. **Phần cần chính xác để code làm**, model lo phần ngôn ngữ.
7. **Rào cản bắt đầu thấp không có nghĩa rào cản lên production thấp.**
8. **Buy-or-build quyết bằng con số**, và **hoài nghi số liệu hype** (tương quan không phải nhân quả).

---

# Tài liệu tham khảo

- Chip Huyen, *AI Engineering: Building Applications with Foundation Models* (O'Reilly, 2025), Chương 1.
- Claude E. Shannon, *Prediction and Entropy of Printed English* (1951).
- Jacob Devlin và cộng sự, *BERT* (2018): https://arxiv.org/abs/1810.04805
- Alec Radford và cộng sự, *Learning Transferable Visual Models From Natural Language Supervision* (CLIP, 2021): https://arxiv.org/abs/2103.00020
- Alexey Dosovitskiy và cộng sự, *An Image is Worth 16x16 Words* (Vision Transformer, 2020): https://arxiv.org/abs/2010.11929
- Yizhong Wang và cộng sự, *Super-NaturalInstructions* (2022): https://arxiv.org/abs/2204.07705
- OpenAI Tokenizer: https://platform.openai.com/tokenizer
- pgvector: https://github.com/pgvector/pgvector
