/* ═══════════════════════════════════════════════════════════════════
   로컬 화면 검수용 미리보기 데이터
   - index.html 에서 ?preview=login|onboarding|student|nonenrolled|admin 일 때만,
     그리고 CONFIG.SUPABASE_URL 이 비어 있을 때만 이 파일을 불러옵니다.
   - 실제 운영(키 입력 후)에서는 절대 로드되지 않습니다.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  function d(offset) {
    var t = new Date();
    t.setDate(t.getDate() + offset);
    return t.getFullYear() + "-" + p(t.getMonth() + 1) + "-" + p(t.getDate());
  }
  function iso(offset, h, m) {
    var t = new Date();
    t.setDate(t.getDate() + offset);
    t.setHours(h || 23, m || 59, 0, 0);
    return t.toISOString();
  }
  function p(n) { return (n < 10 ? "0" : "") + n; }

  var C1 = "11111111-1111-4111-8111-111111111111";
  var C2 = "22222222-2222-4222-8222-222222222222";
  var BOOK = "33333333-3333-4333-8333-333333333333";
  var BOOK2 = "44444444-4444-4444-8444-444444444444";

  var cls1 = {
    id: C1, name: "1~2월 선행반", short_name: "선행반",
    description: "근로관계 법령 집중 · 7주",
    start_date: d(-21), end_date: d(21), weekday: new Date().getDay(),
    start_time: "14:00:00", end_time: "15:40:00", minutes: 100,
    meet_url: "https://meet.google.com/abc-defg-hij",
    notice: "다음 주 목요일은 학교 행사로 수업 시작이 30분 늦어요.",
    is_active: true, sort_order: 1
  };
  var cls2 = {
    id: C2, name: "1:1 질의·클리닉", short_name: "클리닉",
    description: "질문·첨삭 개별 진행", start_date: null, end_date: null, weekday: null,
    start_time: null, end_time: null, minutes: 30, meet_url: null, notice: null,
    is_active: true, sort_order: 2
  };

  var lessons = [
    { id: "l1", class_id: C1, no: 1, title: "법령 읽는 법 — 조문·숫자 기준", unit: "OT", lesson_date: d(-21), start_time: "14:00:00", end_time: "15:40:00", meet_url: null, replay_url: "https://example.com/replay/1", replay_duration: "1:32:40", is_cancelled: false },
    { id: "l2", class_id: C1, no: 2, title: "근로계약과 근로조건", unit: "핵심 법령", lesson_date: d(-14), start_time: "14:00:00", end_time: "15:40:00", meet_url: null, replay_url: "https://example.com/replay/2", replay_duration: "1:38:12", is_cancelled: false },
    { id: "l3", class_id: C1, no: 3, title: "근로기준법 — 근로계약과 임금", unit: "핵심 법령", lesson_date: d(0), start_time: "14:00:00", end_time: "15:40:00", meet_url: "https://meet.google.com/abc-defg-hij", replay_url: null, replay_duration: null, is_cancelled: false },
    { id: "l4", class_id: C1, no: 4, title: "근로시간과 휴일·휴가", unit: "핵심 법령", lesson_date: d(7), start_time: "14:00:00", end_time: "15:40:00", meet_url: null, replay_url: null, replay_duration: null, is_cancelled: false },
    { id: "l5", class_id: C1, no: 5, title: "임금과 퇴직급여", unit: "핵심 법령", lesson_date: d(14), start_time: "14:00:00", end_time: "15:40:00", meet_url: null, replay_url: null, replay_duration: null, is_cancelled: false }
  ];

  var materials = [
    { id: "m1", class_id: C1, lesson_id: "l3", round_label: "3회", kind: "note", title: "3회 판서 노트 · 근로계약과 임금", storage_path: C1 + "/l3/note.pdf", pages: 18, size_bytes: 4400000, created_at: iso(0, 12, 40), is_published: true },
    { id: "m2", class_id: C1, lesson_id: "l3", round_label: "3회", kind: "law", title: "3회 조문표 · 근로기준법 제17조·제43조", storage_path: C1 + "/l3/law.pdf", pages: 4, size_bytes: 1100000, created_at: iso(0, 12, 42), is_published: true },
    { id: "m3", class_id: C1, lesson_id: "l2", round_label: "2회", kind: "note", title: "2회 판서 노트 · 근로계약과 근로조건", storage_path: C1 + "/l2/note.pdf", pages: 16, size_bytes: 3600000, created_at: iso(-14, 18, 0), is_published: true },
    { id: "m4", class_id: C1, lesson_id: "l2", round_label: "2회", kind: "check", title: "2회 확인학습자료 · 근로계약", storage_path: C1 + "/l2/check.pdf", pages: 6, size_bytes: 1400000, created_at: iso(-14, 18, 5), is_published: true },
    { id: "m5", class_id: C1, lesson_id: "l1", round_label: "1회", kind: "note", title: "1회 판서 노트 · 법령 읽는 법", storage_path: C1 + "/l1/note.pdf", pages: 12, size_bytes: 2800000, created_at: iso(-21, 18, 0), is_published: true },
    { id: "m6", class_id: C1, lesson_id: "l1", round_label: "1회", kind: "law", title: "조문 원문 모음 · 근로기준법", storage_path: C1 + "/l1/law.pdf", pages: 24, size_bytes: 2100000, created_at: iso(-21, 18, 2), is_published: true }
  ];

  var questions = [
    { type: "ox", q: "사용자는 근로계약 체결 시 임금의 구성항목·계산방법·지급방법, 소정근로시간, 휴일, 연차 유급휴가를 서면으로 명시하여 교부해야 한다.", answer: "O", explain: "근로기준법 제17조 제2항입니다. 서면 교부 대상은 네 가지이고, 취업의 장소와 종사할 업무는 제1항 제5호·시행령 제8조에 따라 명시는 하지만 서면 교부 대상은 아닙니다." },
    { type: "choice", q: "근로기준법 제17조에 따라 근로계약을 체결할 때 반드시 명시해야 하는 사항으로 옳지 않은 것은?", options: ["임금", "소정근로시간", "휴일과 연차 유급휴가", "사업장의 상호와 근로자 성명"], answer: 3, explain: "제17조 제1항이 열거한 명시 사항은 임금, 소정근로시간, 휴일, 연차 유급휴가, 취업의 장소와 종사할 업무입니다." },
    { type: "short", q: "근로기준법 제17조는 근로조건을 어떤 방식으로 명시하라고 정하고 있을까요? (두 글자)", accept: ["서면", "서면으로"], answerLabel: "서면", placeholder: "예: 서면", explain: "제17조 제2항이 서면(전자문서 포함) 교부를 정하고 있습니다." },
    { type: "ox", q: "수습 기간에 채용된 근로자에게는 근로조건 서면 명시 의무가 적용되지 않는다.", answer: "X", explain: "수습 여부와 관계없이 제17조가 적용됩니다." }
  ];

  var quizzes = [
    { id: "q3", class_id: C1, lesson_id: "l3", round_label: "3회", title: "3회 복습 쪽지시험", minutes: 3, questions: questions, is_published: true, created_at: iso(0, 12, 50) },
    { id: "q2", class_id: C1, lesson_id: "l2", round_label: "2회", title: "2회 복습 쪽지시험", minutes: 3, questions: questions.slice(0, 4), is_published: true, created_at: iso(-14, 12, 50) }
  ];

  var attempts = [
    { id: "at1", quiz_id: "q2", student_email: "haneul@gmail.com", answers: { 0: "O", 1: 1, 2: "서면", 3: "X" }, score: 75, correct_count: 3, total_count: 4, submitted_at: iso(-14, 15, 50) },
    { id: "at2", quiz_id: "q3", student_email: "haneul@gmail.com", answers: { 0: "O", 1: 2, 2: "서면", 3: "X" }, score: 75, correct_count: 3, total_count: 4, submitted_at: iso(0, 15, 20) }
  ];

  var homeworks = [
    { id: "h3", class_id: C1, lesson_id: "l3", title: "3회 판서 노트 정리 — 근로계약·임금 조문 표", description: "18쪽 · 빈칸을 채워 사진으로 제출", kind: "복습", due_at: iso(0, 23, 59), problem_name: "03강_판서노트_빈칸.pdf", problem_path: C1 + "/hw/03.pdf", is_published: true, created_at: iso(0, 12, 45) },
    { id: "h2", class_id: C1, lesson_id: "l2", title: "2회 확인학습자료 — 수업 복기 표시", description: "6쪽 · 확인학습", kind: "확인", due_at: iso(-7, 23, 59), problem_name: "02강_확인학습자료.pdf", problem_path: C1 + "/hw/02.pdf", is_published: true, created_at: iso(-14, 18, 10) },
    { id: "h1", class_id: C1, lesson_id: "l1", title: "1회 조문 빈칸 노트", description: "12쪽 · 조문", kind: "조문", due_at: iso(-18, 23, 59), problem_name: "01강_조문빈칸.pdf", problem_path: C1 + "/hw/01.pdf", is_published: true, created_at: iso(-21, 18, 10) }
  ];

  var submissions = [
    { id: "s2", homework_id: "h2", student_email: "haneul@gmail.com", file_path: "u/h2/1.jpg", file_name: "02강_확인학습_김하늘.jpg", size_bytes: 1600000, mime: "image/jpeg", status: "submitted", submitted_at: iso(-8, 22, 14) },
    { id: "s1", homework_id: "h1", student_email: "haneul@gmail.com", file_path: "u/h1/1.jpg", file_name: "01강_조문빈칸_김하늘.jpg", size_bytes: 1900000, mime: "image/jpeg", status: "checked", teacher_comment: "빈칸 정확해요. 3번 조문 숫자만 다시 확인!", submitted_at: iso(-19, 22, 12), checked_at: iso(-18, 10, 2) }
  ];

  var faqs = [
    { id: "f1", class_id: null, unit: "4단원 근로관계와 산업 안전", question: "해고 예고와 부당해고 구제 신청은 무엇이 다른가요?", answer: "해고 예고는 <b>절차</b> 규정입니다. 원칙적으로 30일 전에 예고하고, 예고하지 않으면 30일분 이상의 통상임금을 지급해야 합니다(근로기준법 제26조). 부당해고 구제 신청은 해고가 <b>정당하지 않을 때</b> 노동위원회에 다투는 절차이고, 해고가 있은 날부터 <b>3개월 이내</b>에 신청해야 합니다.", tags: ["해고", "예고", "구제"], sort_order: 1, is_published: true },
    { id: "f2", class_id: null, unit: "4단원 근로관계와 산업 안전", question: "근로계약서에 반드시 서면으로 명시해야 하는 항목은 무엇인가요?", answer: "서면으로 교부해야 하는 것은 <b>임금의 구성항목·계산방법·지급방법, 소정근로시간, 휴일, 연차 유급휴가</b> 네 가지입니다(근로기준법 제17조 제2항). 취업의 장소와 종사할 업무는 명시는 하지만 서면 교부 대상은 아닙니다.", tags: ["근로계약서", "서면", "명시"], sort_order: 2, is_published: true },
    { id: "f3", class_id: null, unit: "4단원 근로관계와 산업 안전", question: "산재 신청은 어디에 하고, 인정 여부는 누가 판단하나요?", answer: "요양급여는 <b>근로복지공단</b>에 신청하고, 업무상 재해인지 여부도 근로복지공단이 판단합니다. 결과에 이의가 있으면 심사청구, 그다음 재심사청구 순서로 다툽니다.", tags: ["산재", "근로복지공단"], sort_order: 3, is_published: true },
    { id: "f4", class_id: null, unit: "2단원 진로 직업 설계와 직업 기초 능력", question: "직업 기초 능력 10가지는 무엇인가요?", answer: "의사소통 능력, 수리 능력, 문제해결 능력, 자기개발 능력, 자원관리 능력, 대인관계 능력, 정보 능력, 기술 능력, 조직이해 능력, 직업윤리입니다. 문제에서 <b>‘직업윤리’가 빠진 목록</b>이 자주 정답 선지로 나옵니다.", tags: ["직업기초능력", "10가지"], sort_order: 4, is_published: true },
    { id: "f5", class_id: null, unit: "3단원 취업과 창업", question: "면접에서 지원동기는 어떻게 구성하면 좋나요?", answer: "① 지원동기 ② 직무와 연결되는 경험 ③ 입사 후 포부의 <b>3단 구성</b>이 가장 안정적입니다. 모르는 질문은 ‘지금은 모르지만 이렇게 알아보겠다’로 답하면 됩니다.", tags: ["면접", "지원동기"], sort_order: 5, is_published: true }
  ];

  var catalog = [
    { id: "cat1", kind: "class", name: "1~2월 선행반", subtitle: "근로관계 법령 집중 · 겨울방학 선행", meta: ["1/7 ~ 2/25", "7주 · 매주 목 14:00"], badge: "모집 중", price_text: "사전 상담 후 개별 안내", price_note: "결제 페이지에서 안내합니다", cta_label: "수강 신청", pay_url: "https://yeonteacher.kr/class1", class_id: C1, is_public: true, sort_order: 1 },
    { id: "cat2", kind: "class", name: "3~6월 개념완성반", subtitle: "6개 영역 전 범위 개념 완성", meta: ["3.2 ~ 6.30", "24회"], badge: "개강 예정", price_text: "사전 상담 후 개별 안내", price_note: "개강 일정 확정 후 공지", cta_label: "신청 안내", pay_url: null, class_id: null, is_public: true, sort_order: 2 },
    { id: BOOK, kind: "book", name: "2028 성직 5단원 입문편", subtitle: "근로관계와 산업 안전 — 처음 배우는 학생용", meta: ["본문 + 확인 문제", "133쪽"], badge: "판매 중", price_text: "교재 문의", price_note: "결제 후 이메일 등록하면 내려받기", cta_label: "구매 안내", pay_url: "https://yeonteacher.kr/book", book_path: "books/" + BOOK + "/intro.pdf", book_name: "2028_성직_5단원_입문편.pdf", class_id: null, is_public: true, sort_order: 1 },
    { id: BOOK2, kind: "book", name: "2028 성직 실전 N제", subtitle: "2028 대비 실전 문항 모음", meta: ["구성 준비 중"], badge: "출간 예정", price_text: "가격 미정", price_note: "출간 시 공지", cta_label: "구매 안내", pay_url: null, book_path: null, class_id: null, is_public: true, sort_order: 2 },
    { id: "cat5", kind: "vod", name: "성직 5단원 단과 VOD", subtitle: "판서 화면과 함께 다시 보는 회차별 강의", meta: ["5단원", "회차별 업로드"], badge: "준비 중", price_text: "가격 미정", price_note: "판매 시작 시 공지", cta_label: "안내", pay_url: null, class_id: null, is_public: true, sort_order: 1 }
  ];

  var profile = { id: "preview-user", email: "haneul@gmail.com", name: "김하늘", role: "student", school: "대동세무고", grade: "예비 고3", phone: "010-0000-0000", parent_phone: "010-1111-1111" };

  var rows = {
    profile: profile,
    enrollments: [
      { id: "e1", class_id: C1, student_email: "haneul@gmail.com", student_name: "김하늘", status: "active", classes: cls1 },
      { id: "e2", class_id: C2, student_email: "haneul@gmail.com", student_name: "김하늘", status: "active", classes: cls2 }
    ],
    lessons: lessons,
    materials: materials,
    quizzes: quizzes,
    attempts: attempts,
    homeworks: homeworks,
    submissions: submissions,
    faqs: faqs,
    catalog: catalog,
    books: [{ id: "b1", catalog_item_id: BOOK, student_email: "haneul@gmail.com", status: "active", catalog_items: catalog[2] }]
  };

  var nonEnrolled = {
    email: "newstudent@gmail.com",
    name: "박소연",
    profile: { id: "preview-guest", email: "newstudent@gmail.com", name: "박소연", role: "student", school: "정의여고", grade: "고2", phone: "010-2222-3333", parent_phone: null },
    rows: {
      profile: { id: "preview-guest", email: "newstudent@gmail.com", name: "박소연", role: "student", school: "정의여고", grade: "고2", phone: "010-2222-3333", parent_phone: null },
      enrollments: [], lessons: [], materials: [], quizzes: [], attempts: [], homeworks: [], submissions: [],
      faqs: faqs, catalog: catalog,
      books: [{ id: "b2", catalog_item_id: BOOK, student_email: "newstudent@gmail.com", status: "active", catalog_items: catalog[2] }]
    }
  };

  var admin = {
    students: [
      profile,
      { id: "u2", email: "minseo@gmail.com", name: "최민서", role: "student", school: "대동세무고", grade: "예비 고3", phone: "010-3333-4444", parent_phone: "010-5555-6666", created_at: iso(-20, 11, 0) },
      { id: "u3", email: "jiwoo@gmail.com", name: "한지우", role: "student", school: "정의여고", grade: "N수생", phone: "010-7777-8888", parent_phone: null, created_at: iso(-12, 20, 0) },
      { id: "u4", email: "parent@gmail.com", name: "박정은", role: "student", member_type: "parent", child_name: "김민성", school: "대동세무고", grade: "예비 고3", phone: "010-9999-0000", created_at: iso(-9, 19, 0) }
    ],
    classes: [cls1, cls2],
    enrolls: [
      { id: "e1", class_id: C1, student_email: "haneul@gmail.com", student_name: "김하늘", status: "active" },
      { id: "e2", class_id: C2, student_email: "haneul@gmail.com", student_name: "김하늘", status: "active" },
      { id: "e3", class_id: C1, student_email: "minseo@gmail.com", student_name: "최민서", status: "active" },
      { id: "e4", class_id: C1, student_email: "sujin@gmail.com", student_name: "", status: "active" },
      { id: "e5", class_id: C2, student_email: "parent@gmail.com", student_name: "김민성", status: "active" }
    ],
    lessons: lessons,
    materials: materials,
    quizzes: quizzes,
    attempts: attempts.concat([
      { id: "at3", quiz_id: "q3", student_email: "minseo@gmail.com", answers: { 0: "O", 1: 1, 2: "서면", 3: "O" }, score: 50, correct_count: 2, total_count: 4, submitted_at: iso(0, 16, 10) }
    ]),
    homeworks: homeworks,
    submissions: submissions.concat([
      { id: "s3", homework_id: "h3", student_email: "minseo@gmail.com", file_path: "u/h3/1.jpg", file_name: "03강_판서노트_최민서.jpg", size_bytes: 2100000, mime: "image/jpeg", status: "submitted", submitted_at: iso(0, 21, 40) }
    ]),
    faqs: faqs,
    catalog: catalog,
    books: [{ id: "b1", catalog_item_id: BOOK, student_email: "haneul@gmail.com", status: "active" }],
    messages: [
      { id: "m1", student_email: "haneul@gmail.com", student_name: "김하늘", sender_role: "student", body: "선생님, 3회차 숙제 제출 기한이 언제까지인가요?", created_at: iso(-1, 21, 10), is_read_by_admin: true },
      { id: "m2", student_email: "haneul@gmail.com", student_name: "김하늘", sender_role: "admin", body: "다음 수업 전날 밤 12시까지예요. 사진으로 올려 주세요.", created_at: iso(-1, 21, 22), is_read_by_admin: true },
      { id: "m3", student_email: "minseo@gmail.com", student_name: "최민서", sender_role: "student", body: "저번주 수업 녹화본 다시 볼 수 있을까요?", created_at: iso(0, 9, 5), is_read_by_admin: false },
      { id: "m4", student_email: "parent@gmail.com", student_name: "박정은 (김민성 학부모)", sender_role: "student", body: "아이 결석하면 보강은 어떻게 하나요?", created_at: iso(0, 8, 30), is_read_by_admin: false },
      { id: "m5", student_email: "jiwoo@gmail.com", student_name: "한지우", sender_role: "student", body: "1월 선행반 자리 아직 있나요?", created_at: iso(-2, 15, 0), is_read_by_admin: true }
    ]
  };

  window.__PREVIEW_DATA = {
    adminEmail: "yeonteacher.zig@gmail.com",
    student: { profile: profile, rows: rows },
    nonEnrolled: nonEnrolled,
    admin: admin
  };
})();
