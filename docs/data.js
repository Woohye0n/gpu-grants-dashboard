window.GPU_GRANTS = {
 "generated_at": "2027-01-01T09:11+09:00",
 "generated_at_kst": "2027-01-01 09:11",
 "timezone": "Asia/Seoul (KST)",
 "sources": [
  {
   "key": "aiinfrahub",
   "label": "국가 AI컴퓨팅자원 지원포털",
   "url": "https://aiinfrahub.kr/project",
   "kind": "builtin",
   "ci_blocked": false,
   "note": "",
   "ok": true,
   "stale": false,
   "count": 7,
   "error": "",
   "collected_at": ""
  },
  {
   "key": "nipa",
   "label": "정보통신산업진흥원(NIPA)",
   "url": "https://www.nipa.kr/home/2-2",
   "kind": "builtin",
   "ci_blocked": false,
   "note": "",
   "ok": true,
   "stale": false,
   "count": 10,
   "error": "",
   "collected_at": ""
  },
  {
   "key": "seoulaihub",
   "label": "서울 AI 허브",
   "url": "https://www.seoulaihub.kr/board/board_basic/board_list.asp?scrID=0000000170&pageNum=4&subNum=1&ssubNum=1&page=1",
   "kind": "builtin",
   "ci_blocked": false,
   "note": "",
   "ok": true,
   "stale": false,
   "count": 3,
   "error": "",
   "collected_at": ""
  },
  {
   "key": "nia",
   "label": "한국지능정보사회진흥원(NIA)",
   "url": "https://www.nia.or.kr/site/nia_kor/ex/bbs/List.do?cbIdx=78336",
   "kind": "generic",
   "ci_blocked": false,
   "note": "",
   "ok": true,
   "stale": false,
   "count": 0,
   "collected_at": "",
   "error": "게시글 20건을 읽었고, 그중 GPU 관련 공고는 없었습니다"
  },
  {
   "key": "aica_gj_kr",
   "label": "인공지능산업융합사업단(AICA)",
   "url": "https://www.aica-gj.kr/sub.php?PID=0201",
   "kind": "generic",
   "ci_blocked": false,
   "note": "GitHub 러너에는 자동등록방지 페이지가 내려옵니다. 국내 서버에서 수집하므로 정상입니다.",
   "ok": true,
   "stale": false,
   "count": 6,
   "error": "",
   "collected_at": ""
  },
  {
   "key": "kisti",
   "label": "한국과학기술정보연구원(KISTI)",
   "url": "https://www.kisti.re.kr/notifications/post/notice",
   "kind": "generic",
   "ci_blocked": false,
   "note": "GitHub 러너에서는 해외 IP 라 연결이 차단됩니다. 국내 서버에서 수집하므로 정상입니다.",
   "ok": true,
   "stale": false,
   "count": 3,
   "error": "",
   "collected_at": ""
  },
  {
   "key": "ksc",
   "label": "국가슈퍼컴퓨팅센터(KSC)",
   "url": "https://www.ksc.re.kr/notice/gjsh/gjsh/include/list",
   "kind": "generic",
   "ci_blocked": false,
   "note": "",
   "ok": true,
   "stale": false,
   "count": 7,
   "error": "",
   "collected_at": ""
  }
 ],
 "repo": "Woohye0n/gpu-grants-dashboard",
 "stale_sources": [],
 "unknown_models": [],
 "counts": {
  "total": 26,
  "open": 1,
  "upcoming": 1,
  "closing_soon": 0,
  "closed": 22
 },
 "programs": [
  {
   "source": "aiinfrahub",
   "source_label": "국가 AI컴퓨팅자원 지원포털",
   "org": "과기정통부·NIPA·KAIT",
   "uid": "aiinfrahub-08",
   "title": "「2027년 AI컴퓨팅 자원 운용지원 사업」 GPU 사용자 모집(27-1차) 공고",
   "program": "「2027년 AI컴퓨팅 자원 운용지원 사업」",
   "url": "https://aiinfrahub.kr/project/08",
   "posted": "2026-12-31",
   "apply_start": "2026-12-31T15:00",
   "apply_end": "2027-01-31T15:00",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "B300",
    "B200",
    "H200"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "H200",
     "qty": "서버 10대",
     "qty_tokens": "10대",
     "vram": "",
     "line": "H200 — 서버 10대"
    },
    {
     "model": "H200",
     "qty": "서버 2대",
     "qty_tokens": "2대 / 1대",
     "vram": "",
     "line": "(예: H200 서버 2대 신청→B200 서버 1대 할당과 같이 동일 연산 성능을 갖는 타 기종 GPU로 배정 가능)"
    },
    {
     "model": "B200",
     "qty": "서버 1대",
     "qty_tokens": "2대 / 1대",
     "vram": "",
     "line": "(예: H200 서버 2대 신청→B200 서버 1대 할당과 같이 동일 연산 성능을 갖는 타 기종 GPU로 배정 가능)"
    },
    {
     "model": "B300",
     "qty": "서버 93대(744장)",
     "qty_tokens": "93대 / 744장",
     "vram": "",
     "line": "ㅇ 장기과제 트랙 : B300 서버 93대(744장) 이내"
    },
    {
     "model": "B200",
     "qty": "서버 150대(1,200장)",
     "qty_tokens": "150대 / 1,200장",
     "vram": "",
     "line": "ㅇ 단기과제 트랙 : B200 서버 150대(1,200장), H200 서버 141대(1,128장) 이내"
    },
    {
     "model": "B300",
     "qty": "서버 2대(16장)~서버 16대(128장)",
     "qty_tokens": "2대 / 16장 / 16대 / 128장",
     "vram": "",
     "line": "B300 서버 2대(16장)~서버 16대(128장)"
    }
   ],
   "scale": [],
   "cost": [
    {
     "audience": "학계·연구계",
     "text": "무상, 단, 지원받은 자원을 활용한 연구결과를 공개하여야 함"
    }
   ],
   "usage_period": {
    "text": "지원기간 내에서 1개월 단위로 산정하여 신청 가능, 고정할당 방식으로 운영",
    "start": null,
    "end": null
   },
   "summary": "「2027년 AI컴퓨팅 자원 운용지원 사업」GPU 사용자 모집(27-1차) 공고",
   "attachments": [
    {
     "name": "1. [공고문] 「2027년 AI 컴퓨팅 자원 운용지원 사업」 사용자 모집(27-1차).hwpx",
     "url": "https://aiinfrahub.kr/api/attach/2031?fileName=1.%20%5B%EA%B3%B5%EA%B3%A0%EB%AC%B8%5D%20%E3%80%8C2027%EB%85%84%20AI%20%EC%BB%B4%ED%93%A8%ED%8C%85%20%EC%9E%90%EC%9B%90%20%EC%9A%B4%EC%9A%A9%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%9A%A9%EC%9E%90%20%EB%AA%A8%EC%A7%91%2827-1%EC%B0%A8%29.hwpx"
    },
    {
     "name": "2. [공모안내서] 「2027년 AI 컴퓨팅 자원 운용지원 사업」 사용자 모집(27-1차).hwpx",
     "url": "https://aiinfrahub.kr/api/attach/2032?fileName=2.%20%5B%EA%B3%B5%EB%AA%A8%EC%95%88%EB%82%B4%EC%84%9C%5D%20%E3%80%8C2027%EB%85%84%20AI%20%EC%BB%B4%ED%93%A8%ED%8C%85%20%EC%9E%90%EC%9B%90%20%EC%9A%B4%EC%9A%A9%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%9A%A9%EC%9E%90%20%EB%AA%A8%EC%A7%91%2827-1%EC%B0%A8%29.hwpx"
    },
    {
     "name": "3. [사업수행계획서(양식)] 「2027년 AI 컴퓨팅 자원 운용지원 사업」 사용자 모집(27-1차).hwpx",
     "url": "https://aiinfrahub.kr/api/attach/2033?fileName=3.%20%5B%EC%82%AC%EC%97%85%EC%88%98%ED%96%89%EA%B3%84%ED%9A%8D%EC%84%9C%28%EC%96%91%EC%8B%9D%29%5D%20%E3%80%8C2027%EB%85%84%20AI%20%EC%BB%B4%ED%93%A8%ED%8C%85%20%EC%9E%90%EC%9B%90%20%EC%9A%B4%EC%9A%A9%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%9A%A9%EC%9E%90%20%EB%AA%A8%EC%A7%91%2827-1%EC%B0%A8%29.hwpx"
    },
    {
     "name": "4. [제출서류(양식)] 「2027년 AI 컴퓨팅 자원 운용지원 사업」 사용자 모집(27-1차).hwpx",
     "url": "https://aiinfrahub.kr/api/attach/2034?fileName=4.%20%5B%EC%A0%9C%EC%B6%9C%EC%84%9C%EB%A5%98%28%EC%96%91%EC%8B%9D%29%5D%20%E3%80%8C2027%EB%85%84%20AI%20%EC%BB%B4%ED%93%A8%ED%8C%85%20%EC%9E%90%EC%9B%90%20%EC%9A%B4%EC%9A%A9%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%9A%A9%EC%9E%90%20%EB%AA%A8%EC%A7%91%2827-1%EC%B0%A8%29.hwpx"
    },
    {
     "name": "5. 관련 규정.zip",
     "url": "https://aiinfrahub.kr/api/attach/2035?fileName=5.%20%EA%B4%80%EB%A0%A8%20%EA%B7%9C%EC%A0%95.zip"
    },
    {
     "name": "1. [공고문] 「2027년 AI 컴퓨팅 자원 운용지원 사업」 사용자 모집(27-1차).hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=b9dMcHerxIRvjp4nhd*FDw==&fileTy=ATTACH&fileNo=Qfl8L2IlCatqZfeRxdz0Cg=="
    },
    {
     "name": "2. [공모안내서] 「2027년 AI 컴퓨팅 자원 운용지원 사업」 사용자 모집(27-1차).hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=f4USoIzKjxwWZ9QJjYaczQ==&fileTy=ATTACH&fileNo=oOug0VGv^6FeNZ8z9mFnjA=="
    },
    {
     "name": "3. [사업수행계획서(양식)] 「2027년 AI 컴퓨팅 자원 운용지원 사업」 사용자 모집(27-1차).hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=wUhLRlHV2zT9jg8EABHZ7g==&fileTy=ATTACH&fileNo=UTLyKI4mBIk^SSvgZEf2Nw=="
    },
    {
     "name": "4. [제출서류(양식)] 「2027년 AI 컴퓨팅 자원 운용지원 사업」 사용자 모집(27-1차).hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=jDUbVq0vXSRSsLPlGf3WCg==&fileTy=ATTACH&fileNo=9mpUU*iRDoJBHEWyJdAW4w=="
    },
    {
     "name": "5. 관련 규정.zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=moo^AKVFQ78miMLopxWfzQ==&fileTy=ATTACH&fileNo=FcwUuxso9nPACj5mnx1sHA=="
    }
   ],
   "links": [
    {
     "label": "국가 AI컴퓨팅자원 지원포털",
     "url": "https://aiinfrahub.kr/project/08",
     "source": "aiinfrahub"
    },
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/17075",
     "source": "nipa"
    }
   ],
   "also_on": [
    "정보통신산업진흥원(NIPA)"
   ],
   "status": "open",
   "dday": 30,
   "closing_soon": false
  },
  {
   "source": "nipa",
   "source_label": "정보통신산업진흥원(NIPA)",
   "org": "과학기술정보통신부·NIPA",
   "uid": "nipa-17056",
   "title": "2027년도「AI컴퓨팅자원」 운영기관 모집 공고",
   "program": "AI컴퓨팅 자원 임차",
   "url": "https://www.nipa.kr/home/2-2/17056",
   "posted": "2026-12-24",
   "apply_start": "2027-01-14T00:00",
   "apply_end": "2027-01-25T15:00",
   "closed_hint": false,
   "audience": "supplier",
   "gpu_models": [],
   "unknown_models": [],
   "gpu_specs": [],
   "scale": [],
   "cost": [
    {
     "audience": "학계",
     "text": "3) 대학교(원)(대학병원 포함)는 자부담금 부여 대상에서 제외"
    }
   ],
   "usage_period": {
    "text": "",
    "start": null,
    "end": null
   },
   "summary": "과학기술정보통신부와 정보통신산업진흥원은 인공지능에 특화된 연산자원 지원을 통한",
   "attachments": [
    {
     "name": "붙임 1. 2027년 AI컴퓨팅자원 운영기관 모집 공고.hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=aiplozDgrhyU9IxnUa9uYQ==&fileTy=ATTACH&fileNo=JxM1sYPHHPQ*Xh0eIq^*9w=="
    },
    {
     "name": "붙임 2. 2027년 AI컴퓨팅자원 운영기관 공모안내서.hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=*7dm^sZQvmy9ukKI2eFiUw==&fileTy=ATTACH&fileNo=6IHuhqgXkIB1bQfaAuXe9Q=="
    },
    {
     "name": "붙임 3. 2027년 AI컴퓨팅 자원사업 사업계획서(양식) 및 제출서류.zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=u7XZsyXrITBt224AVmVAKA==&fileTy=ATTACH&fileNo=IbYTraIDyC2H45QzhL4afg=="
    },
    {
     "name": "붙임 4. 외부사용자 메뉴얼(NXT시스템-회원가입, 접수).zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=7jPjYLO4CgnRHQV472jv4Q==&fileTy=ATTACH&fileNo=qcV*2kPTMBcK2U2hzGrmVg=="
    }
   ],
   "links": [
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/17056",
     "source": "nipa"
    }
   ],
   "also_on": [],
   "status": "upcoming",
   "dday": 24,
   "closing_soon": false
  },
  {
   "source": "aica_gj_kr",
   "source_label": "인공지능산업융합사업단(AICA)",
   "org": "광주광역시 · AICA",
   "uid": "aica_gj_kr-httpswwwaica-gjkrsubphpPID0201page3categ",
   "title": "2026년 국가 AI데이터센터 고도화 사업 이용자 추가모집(상시) 공고",
   "program": "인공지능산업융합사업단(AICA)",
   "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=3&category=&searchText=&searchType=&action=Read&idx=2859",
   "posted": "2026-06-09",
   "apply_start": "2026-06-09",
   "apply_end": null,
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "H100",
    "B200"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "H100",
     "qty": "8장",
     "qty_tokens": "8장",
     "vram": "",
     "line": "1트랙 H100 8장 고정 및 동적할당"
    },
    {
     "model": "B200",
     "qty": "8장",
     "qty_tokens": "8장",
     "vram": "",
     "line": "2트랙 B200 8장 고정 및 동적할당"
    }
   ],
   "scale": [],
   "cost": [
    {
     "audience": "",
     "text": "1트랙 H100 40만원/1장 20만원/1장"
    },
    {
     "audience": "",
     "text": "2트랙 B200 80만원/1장 40만원/1장"
    },
    {
     "audience": "",
     "text": "구분 가속기 기업분담금 할인 적용(50%) 비고"
    }
   ],
   "usage_period": {
    "text": "o (지원기간) 협약체결일 ~ ’26. 12월(또는 예산소진시까지) ※ 트랙별상이",
    "start": null,
    "end": null
   },
   "summary": "인공지능산업융합사업단(AICA)에서는 인공지능 연구·개발·서비스에 특화된 고성능 GPU를 활용할 이용자 모집을 추진하오니 관심 있는 분들의 많은 지원 바랍니다.",
   "attachments": [
    {
     "name": "[공고문] 2026년 국가 AI데이터센터 고도화 사업 이용자 추가모집(상시) 공고문.pdf",
     "url": "https://www.aica-gj.kr/mod/board/boardDownload.php?fileIdx=2054&boardNo=business"
    }
   ],
   "links": [
    {
     "label": "인공지능산업융합사업단(AICA)",
     "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=3&category=&searchText=&searchType=&action=Read&idx=2859",
     "source": "aica_gj_kr"
    }
   ],
   "also_on": [],
   "status": "unknown",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "ksc",
   "source_label": "국가슈퍼컴퓨팅센터(KSC)",
   "org": "KISTI 국가슈퍼컴퓨팅본부",
   "uid": "ksc-158",
   "title": "국가슈퍼컴퓨터 6호기 「한강(Hangang)」 정식 서비스 개시 안내",
   "program": "국가슈퍼컴퓨팅센터(KSC)",
   "url": "https://www.ksc.re.kr/notice/gjsh/gjsh/view?gjshkey=158",
   "posted": "2026-12-11",
   "apply_start": null,
   "apply_end": null,
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "H200",
    "V100",
    "GH200"
   ],
   "unknown_models": [],
   "gpu_specs": [],
   "scale": [],
   "cost": [],
   "usage_period": {
    "text": "",
    "start": null,
    "end": null
   },
   "summary": "국가슈퍼컴퓨터 6호기 「한강(HANGANG)」이 베타 서비스 운영과 정식 서비스 준비를 마치고, 아래와 같이 정식 서비스를 시작합니다.",
   "attachments": [],
   "links": [
    {
     "label": "국가슈퍼컴퓨팅센터(KSC)",
     "url": "https://www.ksc.re.kr/notice/gjsh/gjsh/view?gjshkey=158",
     "source": "ksc"
    }
   ],
   "also_on": [],
   "status": "unknown",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aiinfrahub",
   "source_label": "국가 AI컴퓨팅자원 지원포털",
   "org": "과기정통부·NIPA·KAIT",
   "uid": "aiinfrahub-03",
   "title": "[접수마감]「첨단 GPU 활용 지원 사업」베타서비스 참여자 모집 공고문",
   "program": "「첨단 GPU 활용 지원 사업」",
   "url": "https://aiinfrahub.kr/project/03",
   "posted": "2025-12-22",
   "apply_start": "2025-12-22T13:45",
   "apply_end": "2025-12-26T15:00",
   "closed_hint": true,
   "audience": "user",
   "gpu_models": [
    "B200"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "B200",
     "qty": "최소 2서버 ~ 16서버",
     "qty_tokens": "2서버 / 16서버",
     "vram": "",
     "line": "B200 서버 수(대) — 최소 2서버 ~ 16서버"
    },
    {
     "model": "B200",
     "qty": "서버 64대(512장)",
     "qty_tokens": "64대 / 512장",
     "vram": "",
     "line": "○ (지원규모) ’25년 추경 정부 구매분 중 B200 서버 64대(512장)"
    }
   ],
   "scale": [
    "(지원규모) ’25년 추경 정부 구매분 중 B200 서버 64대(512장)"
   ],
   "cost": [
    {
     "audience": "",
     "text": "(비용) 자부담금 전액 면제(무상 지원)"
    }
   ],
   "usage_period": {
    "text": "",
    "start": null,
    "end": null
   },
   "summary": "과학기술정보통신부와 정보통신산업진흥원은 국가 AI 경쟁력 강화를 위해 구축중인 첨단 GPU 자원의 안정적이고 효율적인 배분·운영을 목적으로 「첨단 GPU 활용 지원 사업」 의 베타서비스 참여자를 모집하오니 많은 관심과 참여를 바랍니다.",
   "attachments": [
    {
     "name": "(붙임) 「첨단 GPU 활용 지원 사업」 베타서비스 참여자 모집 공고문.hwp",
     "url": "https://aiinfrahub.kr/api/attach/30?fileName=%28%EB%B6%99%EC%9E%84%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EB%B2%A0%ED%83%80%EC%84%9C%EB%B9%84%EC%8A%A4%20%EC%B0%B8%EC%97%AC%EC%9E%90%20%EB%AA%A8%EC%A7%91%20%EA%B3%B5%EA%B3%A0%EB%AC%B8.hwp"
    }
   ],
   "links": [
    {
     "label": "국가 AI컴퓨팅자원 지원포털",
     "url": "https://aiinfrahub.kr/project/03",
     "source": "aiinfrahub"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aiinfrahub",
   "source_label": "국가 AI컴퓨팅자원 지원포털",
   "org": "과기정통부·NIPA·KAIT",
   "uid": "aiinfrahub-02",
   "title": "[접수마감]「첨단 GPU 활용 지원 사업」사용자 모집 공고 (25-1차)",
   "program": "「첨단 GPU 활용 지원 사업」",
   "url": "https://aiinfrahub.kr/project/02",
   "posted": "2025-12-22",
   "apply_start": "2025-12-22T13:40",
   "apply_end": "2026-01-28T15:00",
   "closed_hint": true,
   "audience": "user",
   "gpu_models": [
    "H200",
    "B200"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "H200",
     "qty": "최소 서버 2대(16장) ~ 최대 서버 32대(256장)",
     "qty_tokens": "2대 / 16장 / 32대 / 256장",
     "vram": "",
     "line": "H200 — ㆍ 최소 서버 2대(16장) ~ 최대 서버 32대(256장)"
    },
    {
     "model": "B200",
     "qty": "최소 서버 2대(16장) ~ 최대 서버 16대(128장)",
     "qty_tokens": "2대 / 16장 / 16대 / 128장",
     "vram": "",
     "line": "B200 — ㆍ 최소 서버 2대(16장) ~ 최대 서버 16대(128장)"
    },
    {
     "model": "H200",
     "qty": "서버 총 287대(2,296장)",
     "qty_tokens": "287대 / 2,296장",
     "vram": "",
     "line": "□ (지원규모) ’25년 추경 정부 구매분 중 H200 서버 총 287대(2,296장), B200 서버 총 255대(2,040장)"
    },
    {
     "model": "B200",
     "qty": "서버 총 255대(2,040장)",
     "qty_tokens": "2,296장 / 255대 / 2,040장",
     "vram": "",
     "line": "□ (지원규모) ’25년 추경 정부 구매분 중 H200 서버 총 287대(2,296장), B200 서버 총 255대(2,040장)"
    }
   ],
   "scale": [
    "(지원규모) ’25년 추경 정부 구매분 중 H200 서버 총 287대(2,296장), B200 서버 총 255대(2,040장)",
    "(지원 규모) H200 서버 2대(16장) ~ 서버 32대(256장)"
   ],
   "cost": [
    {
     "audience": "학계·연구계",
     "text": "무상, 단, 지원받은 자원을 활용한 연구결과를 공개하여야 함"
    },
    {
     "audience": "산업계",
     "text": "H200 서버 1대 320만원/월, B200 서버 1대 640만원/월, 청년기업 50%할인"
    }
   ],
   "usage_period": {
    "text": "(지원기간) 협약체결일로부터 3개월~ 12개월 이내 지원",
    "start": null,
    "end": null
   },
   "summary": "과학기술정보통신부와 정보통신산업진흥원은 국가 AI 경쟁력 강화를 위해 대규모로 구축된 첨단 GPU 자원을 활용하여, 산·학·연의 혁신적인 AI 연구 및 서비스 개발을 지원하고자 「첨단 GPU 활용 지원 사업」의 사용자를 모집하오니 많은 관심과 참여를 바랍니다.",
   "attachments": [
    {
     "name": "(붙임1) [공고문] 「첨단 GPU 활용 지원 사업」사용자 모집(25-1차).hwp",
     "url": "https://aiinfrahub.kr/api/attach/25?fileName=%28%EB%B6%99%EC%9E%841%29%20%5B%EA%B3%B5%EA%B3%A0%EB%AC%B8%5D%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%EC%82%AC%EC%9A%A9%EC%9E%90%20%EB%AA%A8%EC%A7%91%2825-1%EC%B0%A8%29.hwp"
    },
    {
     "name": "(붙임2) [공모안내서] 「첨단 GPU 활용 지원 사업」 사용자 모집(25-1차) 공모 안내서(산학연 대상).hwp",
     "url": "https://aiinfrahub.kr/api/attach/26?fileName=%28%EB%B6%99%EC%9E%842%29%20%5B%EA%B3%B5%EB%AA%A8%EC%95%88%EB%82%B4%EC%84%9C%5D%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%9A%A9%EC%9E%90%20%EB%AA%A8%EC%A7%91%2825-1%EC%B0%A8%29%20%EA%B3%B5%EB%AA%A8%20%EC%95%88%EB%82%B4%EC%84%9C%28%EC%82%B0%ED%95%99%EC%97%B0%20%EB%8C%80%EC%83%81%29.hwp"
    },
    {
     "name": "(붙임3) 「첨단 GPU 활용 지원 사업」 사업수행계획서(산학연용).hwp",
     "url": "https://aiinfrahub.kr/api/attach/27?fileName=%28%EB%B6%99%EC%9E%843%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%97%85%EC%88%98%ED%96%89%EA%B3%84%ED%9A%8D%EC%84%9C%28%EC%82%B0%ED%95%99%EC%97%B0%EC%9A%A9%29.hwp"
    },
    {
     "name": "(붙임4) 제출서류 양식.hwp",
     "url": "https://aiinfrahub.kr/api/attach/28?fileName=%28%EB%B6%99%EC%9E%844%29%20%EC%A0%9C%EC%B6%9C%EC%84%9C%EB%A5%98%20%EC%96%91%EC%8B%9D.hwp"
    },
    {
     "name": "(붙임5) 관련 규정.Zip",
     "url": "https://aiinfrahub.kr/api/attach/29?fileName=%28%EB%B6%99%EC%9E%845%29%20%EA%B4%80%EB%A0%A8%20%EA%B7%9C%EC%A0%95.Zip"
    }
   ],
   "links": [
    {
     "label": "국가 AI컴퓨팅자원 지원포털",
     "url": "https://aiinfrahub.kr/project/02",
     "source": "aiinfrahub"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aiinfrahub",
   "source_label": "국가 AI컴퓨팅자원 지원포털",
   "org": "과기정통부·NIPA·KAIT",
   "uid": "aiinfrahub-04",
   "title": "[접수마감] 「첨단 GPU 활용 지원 사업」사용자 모집 공고 (산업계)",
   "program": "「첨단 GPU 활용 지원 사업」(산업계)",
   "url": "https://aiinfrahub.kr/project/04",
   "posted": "2026-03-16",
   "apply_start": "2026-03-16T18:00",
   "apply_end": "2026-03-30T18:00",
   "closed_hint": true,
   "audience": "user",
   "gpu_models": [
    "B200"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "B200",
     "qty": "2,000장",
     "qty_tokens": "2,000장",
     "vram": "",
     "line": "□ (지원규모) ’25년 추경 정부 구매분 중 B200 2,000장 이상"
    },
    {
     "model": "B200",
     "qty": "서버 2대(16장) ~ 서버 16대(128장)",
     "qty_tokens": "2대 / 16장 / 16대 / 128장",
     "vram": "",
     "line": "□ (지원규모) 각 과제별 B200 서버 2대(16장) ~ 서버 16대(128장)"
    }
   ],
   "scale": [
    "(지원규모) ’25년 추경 정부 구매분 중 B200 2,000장 이상",
    "(지원규모) 각 과제별 B200 서버 2대(16장) ~ 서버 16대(128장)",
    "(지원 규모) B200 서버 2대(16장) ~ 서버 16대(128장)"
   ],
   "cost": [
    {
     "audience": "산업계",
     "text": "B200 서버 1대 640만원/월, 청년기업 50%할인"
    }
   ],
   "usage_period": {
    "text": "(지원기간) 협약체결일로부터 ~ ‘26. 7. 31.까지",
    "start": null,
    "end": "2026-07-31"
   },
   "summary": "「첨단 GPU 활용 지원 사업」사용자 모집(26-1차) 공고문(산업계 대상)",
   "attachments": [
    {
     "name": "(붙임1) 「첨단 GPU 활용 지원 사업」사용자 모집(26-1차) 공고문(산업계 대상).hwp",
     "url": "https://aiinfrahub.kr/api/attach/781?fileName=%28%EB%B6%99%EC%9E%841%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%EC%82%AC%EC%9A%A9%EC%9E%90%20%EB%AA%A8%EC%A7%91%2826-1%EC%B0%A8%29%20%EA%B3%B5%EA%B3%A0%EB%AC%B8%28%EC%82%B0%EC%97%85%EA%B3%84%20%EB%8C%80%EC%83%81%29.hwp"
    },
    {
     "name": "(붙임2) 「첨단 GPU 활용 지원 사업」 사용자 모집(26-1차) 공모 안내서(산업계 대상).hwp",
     "url": "https://aiinfrahub.kr/api/attach/782?fileName=%28%EB%B6%99%EC%9E%842%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%9A%A9%EC%9E%90%20%EB%AA%A8%EC%A7%91%2826-1%EC%B0%A8%29%20%EA%B3%B5%EB%AA%A8%20%EC%95%88%EB%82%B4%EC%84%9C%28%EC%82%B0%EC%97%85%EA%B3%84%20%EB%8C%80%EC%83%81%29.hwp"
    },
    {
     "name": "(붙임3) 「첨단 GPU 활용 지원 사업」 사업수행계획서(산업계 대상).hwp",
     "url": "https://aiinfrahub.kr/api/attach/783?fileName=%28%EB%B6%99%EC%9E%843%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%97%85%EC%88%98%ED%96%89%EA%B3%84%ED%9A%8D%EC%84%9C%28%EC%82%B0%EC%97%85%EA%B3%84%20%EB%8C%80%EC%83%81%29.hwp"
    },
    {
     "name": "(붙임4) 「첨단 GPU 활용 지원 사업」 제출 서류.hwp",
     "url": "https://aiinfrahub.kr/api/attach/784?fileName=%28%EB%B6%99%EC%9E%844%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%A0%9C%EC%B6%9C%20%EC%84%9C%EB%A5%98.hwp"
    },
    {
     "name": "(붙임5)  관련 규정.Zip",
     "url": "https://aiinfrahub.kr/api/attach/785?fileName=%28%EB%B6%99%EC%9E%845%29%20%20%EA%B4%80%EB%A0%A8%20%EA%B7%9C%EC%A0%95.Zip"
    },
    {
     "name": "(붙임1) 「첨단 GPU 활용 지원 사업」사용자 모집(26-1차) 공고문(산업계 대상).hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=dijUyxAEdkNyV6zQgXg3Dg==&fileTy=ATTACH&fileNo=PCgzmWcixftEe3NEVPMttw=="
    },
    {
     "name": "(붙임2) 「첨단 GPU 활용 지원 사업」 사용자 모집(26-1차) 공모 안내서(산업계 대상).hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=ys6R6E0gOY22dQSZUVT29Q==&fileTy=ATTACH&fileNo=TYk9KS8RFUzWO4FR7R*reA=="
    },
    {
     "name": "(붙임3) 「첨단 GPU 활용 지원 사업」 사업수행계획서(산업계 대상).hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=4x0vRcxITYI8TV3YmWyd2w==&fileTy=ATTACH&fileNo=guc2LfMMH3eZHv32mvl3eg=="
    },
    {
     "name": "(붙임4) 「첨단 GPU 활용 지원 사업」 제출 서류.hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=Br0dGvjiYAlhFwlk3sYTUw==&fileTy=ATTACH&fileNo=47FDbCXIGVtaiSG*CLOQGg=="
    },
    {
     "name": "(붙임5) 관련 규정.Zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=DQsDBdNiNEdVAkrZZv6Vww==&fileTy=ATTACH&fileNo=f2nUnx7nr7J1HsWtpCgzhg=="
    }
   ],
   "links": [
    {
     "label": "국가 AI컴퓨팅자원 지원포털",
     "url": "https://aiinfrahub.kr/project/04",
     "source": "aiinfrahub"
    },
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/16571",
     "source": "nipa"
    }
   ],
   "also_on": [
    "정보통신산업진흥원(NIPA)"
   ],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "nipa",
   "source_label": "정보통신산업진흥원(NIPA)",
   "org": "과학기술정보통신부·NIPA",
   "uid": "nipa-16560",
   "title": "2026년 AI컴퓨팅자원 활용기반 강화사업 (GPU 확보·구축·운용지원) 모집 공고",
   "program": "AI컴퓨팅자원 활용기반 강화사업 (GPU 확보·구축·운용지원)",
   "url": "https://www.nipa.kr/home/2-2/16560",
   "posted": "2026-03-12",
   "apply_start": "2026-03-12T16:00",
   "apply_end": "2026-04-13T15:00",
   "closed_hint": false,
   "audience": "supplier",
   "gpu_models": [],
   "unknown_models": [],
   "gpu_specs": [],
   "scale": [],
   "cost": [
    {
     "audience": "",
     "text": "(사업예산) 총 2,080,515백만원"
    },
    {
     "audience": "",
     "text": "- 자사(또는 계열사 등)의 AI모델 개발 및 고도화에 직접 활용, 국내 산·학·연 대상 무상·저렴 GPU 지원 등 활용계획을 상세하게 제시"
    }
   ],
   "usage_period": {
    "text": "(협약 및 사업기간) ‘26. 협약월 ~ ’31. 12.31.(약 68개월, (’26년) 구축 및 서비스 개시, (’27~’31년) 서비스 운영)",
    "start": null,
    "end": "2031-12-31"
   },
   "summary": "2026년 AI컴퓨팅자원 활용기반 강화사업 (GPU 확보·구축·운용지원) 공고",
   "attachments": [
    {
     "name": "붙임1. 2026년 AI컴퓨팅자원 활용기반 강화사업(GPU확보구축운용지원) 공고문.hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=8QEOY41dp7UaqQbKIPJ*Yw==&fileTy=ATTACH&fileNo=BV52avIO8tMa0HvPtrP1Gw=="
    },
    {
     "name": "붙임2. 2026년 AI컴퓨팅자원 활용기반 강화사업(GPU확보구축운용지원) 공모안내서.hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=5iWDnues*lydtFd9dTqn^Q==&fileTy=ATTACH&fileNo=xpVnJcoanZ45K^0J7grtiQ=="
    },
    {
     "name": "붙임3. 수행계획서 및 제출서류 양식.zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=2zi45IyxNpsnjtN^395GLw==&fileTy=ATTACH&fileNo=*N65c2PXufCU*DNwbrp6Cw=="
    },
    {
     "name": "붙임4. 관련 규정.zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=CLFXtGvmQJ2dQN8mMzpwBg==&fileTy=ATTACH&fileNo=Dc8sXlvhkqBD22r6UYwsAg=="
    },
    {
     "name": "붙임5. 외부사용자 메뉴얼(NXT시스템-회원가입, 접수).zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=mn4XmFPmi6VxOQdI8EvM9w==&fileTy=ATTACH&fileNo=K7F7ZuD4Enmtxrv*OSOmcg=="
    }
   ],
   "links": [
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/16560",
     "source": "nipa"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "nipa",
   "source_label": "정보통신산업진흥원(NIPA)",
   "org": "과학기술정보통신부·NIPA",
   "uid": "nipa-16567",
   "title": "2026년도 과학기술정보통신부「고성능컴퓨팅지원」사업 공급사 모집 공고",
   "program": "고성능컴퓨팅지원",
   "url": "https://www.nipa.kr/home/2-2/16567",
   "posted": "2026-03-16",
   "apply_start": "2026-03-16T16:00",
   "apply_end": "2026-04-16T17:00",
   "closed_hint": false,
   "audience": "supplier",
   "gpu_models": [
    "A100",
    "H100",
    "H200",
    "리벨리온 ATOM"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "H100",
     "qty": "1장",
     "qty_tokens": "1장",
     "vram": "",
     "line": "H100/H200 — (1장)"
    },
    {
     "model": "H200",
     "qty": "1장",
     "qty_tokens": "1장",
     "vram": "",
     "line": "H100/H200 — (1장)"
    },
    {
     "model": "H100",
     "qty": "2장",
     "qty_tokens": "2장",
     "vram": "",
     "line": "H100/H200 — (2장)"
    },
    {
     "model": "H200",
     "qty": "2장",
     "qty_tokens": "2장",
     "vram": "",
     "line": "H100/H200 — (2장)"
    },
    {
     "model": "리벨리온 ATOM",
     "qty": "1장, 2장, 3장",
     "qty_tokens": "1장 / 2장 / 3장",
     "vram": "",
     "line": "ATOM PLUS — 1장, 2장, 3장"
    },
    {
     "model": "A100",
     "qty": "2장",
     "qty_tokens": "2장 / 1장 / 4장",
     "vram": "",
     "line": "(상품: A100 2장, H100또는H200 1장/2장/4장/8장/16장)"
    },
    {
     "model": "리벨리온 ATOM",
     "qty": "1~3장",
     "qty_tokens": "1장 / 3장 / 2장",
     "vram": "",
     "line": "(상품 : WARBOY 1장, ATOM+(1~3장), Renegade (1~2장)"
    },
    {
     "model": "A100",
     "qty": "200장",
     "qty_tokens": "200장",
     "vram": "",
     "line": "A100_ 200장 이상"
    }
   ],
   "scale": [],
   "cost": [
    {
     "audience": "",
     "text": "③ 동적할당 장애 발생 조치 프로세스(장애 발생 시 대기시간 8시간 초과하지 않아야 함, 단 대기시간 1시간 단위로 협상 단가의 할인된 금액을 해당 사용자에게 적용하며, 할인비율은 기술/가격협상 시 협의 가능)"
    },
    {
     "audience": "",
     "text": "1개월 무상 지원기간 종료 후, 차년도 사업시작 전까지 3개월 내외 기간동안 사용자에게 시중가 대비 할인된 가격*으로 상품을 지원하여야 함"
    }
   ],
   "usage_period": {
    "text": "1개월 무상 지원기간 종료 후, 차년도 사업시작 전까지 3개월 내외 기간동안 사용자에게 시중가 대비 할인된 가격*으로 상품을 지원하여야 함",
    "start": null,
    "end": null
   },
   "summary": "과학기술정보통신부와 정보통신산업진흥원은 국내 인공지능 산업생태계 조성과 경쟁력 향상을 위해 “26년 고성능 컴퓨팅 지원사업” 참여를 희망하는 공급사(클라우드사)를 모집하오니, 많은 신청 바랍니다.",
   "attachments": [
    {
     "name": "(사업공고) 2026년 고성능컴퓨팅지원 공급사 모집공고문.hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=RALmCXV8rxBInZSB8fM6xg==&fileTy=ATTACH&fileNo=TuyYxumYb2hWXZSaKD8lfg=="
    },
    {
     "name": "[붙임1-1, 2-1] 2026년 고성능컴퓨팅지원 공급사 공고안내서(최종).hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=kNnSkk9SJoe97dF*Ya88AA==&fileTy=ATTACH&fileNo=qVoTI7VAOmThnSUm5oAlEg=="
    },
    {
     "name": "[붙임1-2] 2026년 고성능 컴퓨팅 자원 지원 사업 공급자 신청서.hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=cRYnL3Ez6XNvpdZ1QsPmeQ==&fileTy=ATTACH&fileNo=8DNC5vMc5*uks2qsR^Szhw=="
    },
    {
     "name": "[붙임1-3] 평가항목 참조표(고성능컴퓨팅자원지원사업).hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=g46tQyfgekCOFylOK5FRrg==&fileTy=ATTACH&fileNo=8y9bXf8cqd7Xune0iy7dMA=="
    },
    {
     "name": "[붙임1-4] 공급사 AI가속기 현황 자료(고성능컴퓨팅 지원사업)_v2.xlsx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=ZLT*5VNKSbOyYDh1gh0Owg==&fileTy=ATTACH&fileNo=dOKSY27phxwFtE1ZONleSw=="
    },
    {
     "name": "[붙임2-2] 2026년 국산 AI 반도체 활용 사업 공급자 신청서.hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=jjg996QCMAg^jnVf4eXLkA==&fileTy=ATTACH&fileNo=HQ9MffmrfKw5DzGFNRqJrA=="
    },
    {
     "name": "[붙임2-3] 평가항목 참조표(국산AI반도체활용사업).hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=7LZEUBB5aLbsxTgO4Kq7yQ==&fileTy=ATTACH&fileNo=ZKCsrm*Mnou^ofSKFE7YhA=="
    },
    {
     "name": "[붙임2-4] 기술지원 확약서.hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=rt52f3e1a2AIWVeNpo3q0A==&fileTy=ATTACH&fileNo=UZwpD*uvSsL4RWfbtlkBJA=="
    },
    {
     "name": "[붙임2-5] AI 반도체 설치 확인서.hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=zqOXOK9kLJy2inPxw58D*Q==&fileTy=ATTACH&fileNo=dEqZee7PrAIDbHLDSvoRXQ=="
    },
    {
     "name": "[붙임2-9] 공급사 AI가속기 현황 자료(국산 AI반도체 활용사업)_v2.xlsx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=WHLQoRO8rNkSmm3OUE4LvA==&fileTy=ATTACH&fileNo=ZXLHoT9hqF6R7J7WzI9xrQ=="
    }
   ],
   "links": [
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/16567",
     "source": "nipa"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "nipa",
   "source_label": "정보통신산업진흥원(NIPA)",
   "org": "과학기술정보통신부·NIPA",
   "uid": "nipa-16602",
   "title": "2026년도 과학기술정보통신부「고성능컴퓨팅지원」사업 사용자 모집 공고",
   "program": "고성능컴퓨팅지원",
   "url": "https://www.nipa.kr/home/2-2/16602",
   "posted": "2026-03-25",
   "apply_start": "2026-03-25T12:00",
   "apply_end": "2026-04-23T15:00",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "A100",
    "H100",
    "H200",
    "리벨리온 ATOM"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "A100",
     "qty": "2장",
     "qty_tokens": "2장 / 1장 / 4장",
     "vram": "",
     "line": "신청자 당 A100(2장), H100/H200(1장, 2장, 4장, 8장, 16장) GPU 서버 1식 지원 예정"
    },
    {
     "model": "H100",
     "qty": "1장, 2장, 4장, 8장, 16장",
     "qty_tokens": "2장 / 1장 / 4장 / 8장 / 16장",
     "vram": "",
     "line": "신청자 당 A100(2장), H100/H200(1장, 2장, 4장, 8장, 16장) GPU 서버 1식 지원 예정"
    },
    {
     "model": "H200",
     "qty": "1장, 2장, 4장, 8장, 16장",
     "qty_tokens": "2장 / 1장 / 4장 / 8장 / 16장",
     "vram": "",
     "line": "신청자 당 A100(2장), H100/H200(1장, 2장, 4장, 8장, 16장) GPU 서버 1식 지원 예정"
    },
    {
     "model": "리벨리온 ATOM",
     "qty": "PLUS(1장~3장), Renegade(1장~2장) NPU 서버 1식",
     "qty_tokens": "1장 / 3장",
     "vram": "",
     "line": "신청자 당 WARBOY 1장, ATOM PLUS(1장~3장), Renegade(1장~2장) NPU 서버 1식 지원 예정"
    },
    {
     "model": "H100",
     "qty": "1장",
     "qty_tokens": "1장",
     "vram": "",
     "line": "H100/H200(1장),"
    },
    {
     "model": "H200",
     "qty": "1장",
     "qty_tokens": "1장",
     "vram": "",
     "line": "H100/H200(1장),"
    },
    {
     "model": "리벨리온 ATOM",
     "qty": "PLUS(1장~3장)",
     "qty_tokens": "1장 / 3장",
     "vram": "",
     "line": "ATOM PLUS(1장~3장),"
    },
    {
     "model": "A100",
     "qty": "200장",
     "qty_tokens": "200장 / 860장",
     "vram": "",
     "line": "○ 사업예산 규모 : A100 200장, H100·H200 860장 이상"
    }
   ],
   "scale": [
    "지원내용 : ① (고성능컴퓨팅 지원(GPU) 자원 지원) 전체 505개 내외 기업 등에 지원 예정이며,",
    "사업예산 규모 : A100 200장, H100·H200 860장 이상"
   ],
   "cost": [
    {
     "audience": "",
     "text": "H100/1장 또는 H200/1장 기준 — 40만원/월"
    },
    {
     "audience": "",
     "text": "H100/1장 또는 H200/1장 기준 — 20만원/월"
    },
    {
     "audience": "",
     "text": "A100/1장 기준 — 10만원/월"
    }
   ],
   "usage_period": {
    "text": "사업기간 : 협약 체결일 ∼ 2026. 12. 31.",
    "start": null,
    "end": "2026-12-31"
   },
   "summary": "과학기술정보통신부와 정보통신산업진흥원은 인공지능 산업발전을 위해 인공지능 개발·추론에 필수적인 연산자원과 개발환경을 지원하는 2026년 고성능 컴퓨팅 자원 이용을 희망하는 신청자(기업 등)를 모집하오니, 많은 신청 바랍니다.",
   "attachments": [
    {
     "name": "붙임 1. 2026년 고성능 컴퓨팅 지원 사용자 모집 공고(제2026-0365호).hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=mzyq89PVv7UskrJ3v8Mb1w==&fileTy=ATTACH&fileNo=wkjLxEx1PQGYhoE3*mQ1Tw=="
    },
    {
     "name": "[모집안내문] 2026년 고성능컴퓨팅 지원사업(GPU) 사용자 모집 공모안내서.hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=osEDFxdWV^g37QFC7shvYA==&fileTy=ATTACH&fileNo=Yj1nRbh*fb4ymWG^mgCyjA=="
    },
    {
     "name": "[모집안내문] 붙임1. 2026년 고성능컴퓨팅 지원사업(NPU) 사용자 모집 공모안내서.hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=xzZBFJR3QiWyFB9PaE7VDQ==&fileTy=ATTACH&fileNo=3SRfr*jbad^r736mxVBAwg=="
    },
    {
     "name": "붙임 2. 2026년 고성능컴퓨팅지원(GPU) 사용자 모집안내서(제출서류포함).zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=x^Gpi9Ko3qND^aXO9Fqpdw==&fileTy=ATTACH&fileNo=e9KEBuf^TlVK6yAdeyWJJg=="
    },
    {
     "name": "붙임 3. 2026년 고성능컴퓨팅지원(NPU_국산AI반도체활용사업) 사용자 모집안내서(제출서류포함).zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=QhwtpKUBYMCpRy3Qko6eCQ==&fileTy=ATTACH&fileNo=ZZfVS^6oSFaOS8SCFg3TJA=="
    }
   ],
   "links": [
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/16602",
     "source": "nipa"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "nipa",
   "source_label": "정보통신산업진흥원(NIPA)",
   "org": "과학기술정보통신부·NIPA",
   "uid": "nipa-16797",
   "title": "2026년도 과학기술정보통신부「고성능컴퓨팅지원」사업 사용자 추가모집 공고",
   "program": "고성능컴퓨팅지원",
   "url": "https://www.nipa.kr/home/2-2/16797",
   "posted": "2026-05-29",
   "apply_start": "2026-05-29T16:25",
   "apply_end": "2026-06-29T15:00",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "A100",
    "H100",
    "H200",
    "리벨리온 ATOM"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "H100",
     "qty": "1장,2장,4장,8장",
     "qty_tokens": "2장 / 1장 / 4장 / 8장",
     "vram": "",
     "line": "□ 지원내용 : ① (고성능컴퓨팅 지원(GPU) 자원 지원) 전체 170개 내외 기업 등에 지원 예정이며, 신청자 당 A100(2장), H100/H200(1장,2장,4장,8장) GPU 서버 1식 지원 예정"
    },
    {
     "model": "H200",
     "qty": "1장,2장,4장,8장",
     "qty_tokens": "2장 / 1장 / 4장 / 8장 / 1식",
     "vram": "",
     "line": "□ 지원내용 : ① (고성능컴퓨팅 지원(GPU) 자원 지원) 전체 170개 내외 기업 등에 지원 예정이며, 신청자 당 A100(2장), H100/H200(1장,2장,4장,8장) GPU 서버 1식 지원 예정"
    },
    {
     "model": "A100",
     "qty": "2장",
     "qty_tokens": "2장",
     "vram": "",
     "line": "A100(2장),"
    },
    {
     "model": "H100",
     "qty": "1장",
     "qty_tokens": "1장",
     "vram": "",
     "line": "H100/H200(1장),"
    },
    {
     "model": "H200",
     "qty": "1장",
     "qty_tokens": "1장",
     "vram": "",
     "line": "H100/H200(1장),"
    },
    {
     "model": "리벨리온 ATOM",
     "qty": "PLUS(1장/2장), Renegade(1장/2장) NPU 서버 1식",
     "qty_tokens": "1장 / 2장",
     "vram": "",
     "line": "② (국산 AI반도체 활용(NPU) 자원 지원) 전체 30개 내외 기업·기관 등에 지원 예정이며, 신청자 당 WARBOY 1장, ATOM PLUS(1장/2장), Renegade(1장/2장) NPU 서버 1식 지원 예정"
    },
    {
     "model": "리벨리온 ATOM",
     "qty": "PLUS(1장~2장)",
     "qty_tokens": "1장 / 2장",
     "vram": "",
     "line": "ATOM PLUS(1장~2장),"
    },
    {
     "model": "A100",
     "qty": "80장",
     "qty_tokens": "80장 / 230장",
     "vram": "",
     "line": "○ 사업예산 규모 : A100 80장, H100·H200 230장 내외"
    }
   ],
   "scale": [
    "사업예산 규모 : A100 80장, H100·H200 230장 내외",
    "지원내용 : ① (고성능컴퓨팅 지원(GPU) 자원 지원) 전체 170개 내외 기업 등에 지원 예정이며, 신청자 당 A100(2장), H100/H200(1장,2장,4장,8장) GPU 서버 1식 지원 예정",
    "사업예산 규모 : 35개 내외 기업·기관 당 NPU 자원 1식"
   ],
   "cost": [
    {
     "audience": "",
     "text": "H100/1장 또는 H200/1장 기준 — 40만원/월"
    },
    {
     "audience": "",
     "text": "H100/1장 또는 H200/1장 기준 — 20만원/월"
    },
    {
     "audience": "",
     "text": "A100/1장 기준 — 10만원/월"
    }
   ],
   "usage_period": {
    "text": "사업기간 : 협약 체결일 ∼ 2026. 12. 31.",
    "start": null,
    "end": "2026-12-31"
   },
   "summary": "과학기술정보통신부와 정보통신산업진흥원은 인공지능 산업발전을 위해 인공지능 개발·추론에 필수적인 연산자원과 개발환경을 지원하는 2026년 고성능 컴퓨팅 자원 이용을 희망하는 신청자(기업 등)를 모집하오니, 많은 신청 바랍니다.",
   "attachments": [
    {
     "name": "[모집안내문] 2026년 고성능컴퓨팅 지원사업(GPU) 사용자 추가모집 공모안내서.hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=ZATH*aWSikj5GCvQcwwT1A==&fileTy=ATTACH&fileNo=KbQlyqLkgHQfU6vvRzrfkQ=="
    },
    {
     "name": "붙임2. 2026년 고성능 컴퓨팅 지원(GPU) 사용자(추가모집) 이용신청서 및 현황표.zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=Ug1BF9zyhq0n1HhatL*Dfg==&fileTy=ATTACH&fileNo=LwudOk64xAx*4kWx7vLeuA=="
    },
    {
     "name": "붙임3. 2026년 고성능 컴퓨팅 지원(NPU) 사용자(추가모집) 이용신청서 및 현황표.zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=2aX5Gp8K2GxfkaBrDOXERg==&fileTy=ATTACH&fileNo=Ws8yDNZ06sZUE5qulE5Ddg=="
    },
    {
     "name": "붙임1. 2026년 고성능 컴퓨팅 지원 사용자 추가 모집 공고(제2026-0654호).hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=6*JQdqDRRpFoLGLcIWxu4w==&fileTy=ATTACH&fileNo=ycPs*GlVbTsMTP6*4b^JTw=="
    },
    {
     "name": "고성능컴퓨팅 지원사업 사업관리시스템 메뉴얼.pdf",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=OXByn5Pc6Z5ggkKaJJcChA==&fileTy=ATTACH&fileNo=zPHEDVxdCJfwbA^*D*mb^Q=="
    },
    {
     "name": "[모집안내문] 2026년 고성능컴퓨팅 지원사업(NPU) 사용자 추가모집 공모안내서.hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=szCuSRdrC0om8OiiHNkLvQ==&fileTy=ATTACH&fileNo=QuAWPgOuAMvLf2irhjNm2g=="
    }
   ],
   "links": [
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/16797",
     "source": "nipa"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aiinfrahub",
   "source_label": "국가 AI컴퓨팅자원 지원포털",
   "org": "과기정통부·NIPA·KAIT",
   "uid": "aiinfrahub-05",
   "title": "[접수마감] 「첨단 GPU 활용 지원 사업」사용자 수시 모집 공고(산·학·연 대상)",
   "program": "「첨단 GPU 활용 지원 사업」수시 (산·학·연)",
   "url": "https://aiinfrahub.kr/project/05",
   "posted": "2026-03-31",
   "apply_start": "2026-04-01T19:05",
   "apply_end": "2026-07-09T17:00",
   "closed_hint": true,
   "audience": "user",
   "gpu_models": [
    "H200",
    "B200"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "H200",
     "qty": "최소 서버 2대(16장) ~ 최대 서버 32대(256장)",
     "qty_tokens": "2대 / 16장 / 32대 / 256장",
     "vram": "",
     "line": "H200 — ㆍ 최소 서버 2대(16장) ~ 최대 서버 32대(256장)"
    },
    {
     "model": "B200",
     "qty": "최소 서버 2대(16장) ~ 최대 서버 16대(128장)",
     "qty_tokens": "2대 / 16장 / 16대 / 128장",
     "vram": "",
     "line": "B200 — ㆍ 최소 서버 2대(16장) ~ 최대 서버 16대(128장)"
    }
   ],
   "scale": [
    "(지원규모) H200 서버, B200 서버"
   ],
   "cost": [
    {
     "audience": "학계·연구계",
     "text": "무상, 단, 지원받은 자원을 활용한 연구결과를 공개하여야 함"
    },
    {
     "audience": "산업계",
     "text": "H200 서버 1대 320만원/월, B200 서버 1대 640만원/월, 청년기업 50%할인"
    }
   ],
   "usage_period": {
    "text": "(지원기간) 협약체결일로부터 ~ 최대 ‘26. 12. 31.까지",
    "start": null,
    "end": "2026-12-31"
   },
   "summary": "현재 지원 가능한 GPU 자원이 모두 배정되어 수시모집 신청 접수가 종료되었습니다.",
   "attachments": [
    {
     "name": "(붙임1) 「첨단 GPU 활용 지원 사업」사용자 수시모집 공고문(산학연 대상).hwp",
     "url": "https://aiinfrahub.kr/api/attach/911?fileName=%28%EB%B6%99%EC%9E%841%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%EC%82%AC%EC%9A%A9%EC%9E%90%20%EC%88%98%EC%8B%9C%EB%AA%A8%EC%A7%91%20%EA%B3%B5%EA%B3%A0%EB%AC%B8%28%EC%82%B0%ED%95%99%EC%97%B0%20%EB%8C%80%EC%83%81%29.hwp"
    },
    {
     "name": "(붙임2) 「첨단 GPU 활용 지원 사업」 사용자 수시모집 공고 안내서(산학연 대상).hwp",
     "url": "https://aiinfrahub.kr/api/attach/912?fileName=%28%EB%B6%99%EC%9E%842%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%9A%A9%EC%9E%90%20%EC%88%98%EC%8B%9C%EB%AA%A8%EC%A7%91%20%EA%B3%B5%EA%B3%A0%20%EC%95%88%EB%82%B4%EC%84%9C%28%EC%82%B0%ED%95%99%EC%97%B0%20%EB%8C%80%EC%83%81%29.hwp"
    },
    {
     "name": "(붙임3) 「첨단 GPU 활용 지원 사업」 사업수행계획서(산학연 대상).hwp",
     "url": "https://aiinfrahub.kr/api/attach/913?fileName=%28%EB%B6%99%EC%9E%843%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%82%AC%EC%97%85%EC%88%98%ED%96%89%EA%B3%84%ED%9A%8D%EC%84%9C%28%EC%82%B0%ED%95%99%EC%97%B0%20%EB%8C%80%EC%83%81%29.hwp"
    },
    {
     "name": "(붙임4) 「첨단 GPU 활용 지원 사업」 제출 서류.hwp",
     "url": "https://aiinfrahub.kr/api/attach/914?fileName=%28%EB%B6%99%EC%9E%844%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EC%A0%9C%EC%B6%9C%20%EC%84%9C%EB%A5%98.hwp"
    },
    {
     "name": "(붙임5)  관련 규정.Zip",
     "url": "https://aiinfrahub.kr/api/attach/915?fileName=%28%EB%B6%99%EC%9E%845%29%20%20%EA%B4%80%EB%A0%A8%20%EA%B7%9C%EC%A0%95.Zip"
    },
    {
     "name": "(붙임1) 「첨단 GPU 활용 지원 사업」사용자 수시모집 공고문(산학연 대상).hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=gpxClxqBg6wQpVZdXYAYsg==&fileTy=ATTACH&fileNo=YQYssOIZf5bEsTbtBZ2y8A=="
    },
    {
     "name": "(붙임2) 「첨단 GPU 활용 지원 사업」 사용자 수시모집 공고 안내서(산학연 대상).hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=2CwFpOSK4XWlyH6n8GZ93A==&fileTy=ATTACH&fileNo=snYiFzI7hDBy17e4Mn*TNg=="
    },
    {
     "name": "(붙임3) 「첨단 GPU 활용 지원 사업」 사업수행계획서(산학연 대상).hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=2hiQvO5XPKssj9LI0LO8Ew==&fileTy=ATTACH&fileNo=teT72UJuME9MAm464exfTA=="
    },
    {
     "name": "(붙임4) 「첨단 GPU 활용 지원 사업」 제출 서류.hwp",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=2LSjJmwmrk9aQwPX4QXmiw==&fileTy=ATTACH&fileNo=YQl6unqbzyIihJQIVZDM3g=="
    },
    {
     "name": "(붙임5) 관련 규정.Zip",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=FkZwDhU6XztHvYqxD3NsuA==&fileTy=ATTACH&fileNo=m9tBpVXaUdWOLezN*IdTUQ=="
    }
   ],
   "links": [
    {
     "label": "국가 AI컴퓨팅자원 지원포털",
     "url": "https://aiinfrahub.kr/project/05",
     "source": "aiinfrahub"
    },
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/16668",
     "source": "nipa"
    }
   ],
   "also_on": [
    "정보통신산업진흥원(NIPA)"
   ],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aica_gj_kr",
   "source_label": "인공지능산업융합사업단(AICA)",
   "org": "광주광역시 · AICA",
   "uid": "aica_gj_kr-httpswwwaica-gjkrsubphpPID0201page2categ",
   "title": "2026년 『AI 데이터센터 서비스』 이용자 정기모집(추가 2차) 공고",
   "program": "인공지능산업융합사업단(AICA)",
   "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=2&category=&searchText=&searchType=&action=Read&idx=2920",
   "posted": "2026-09-11",
   "apply_start": "2026-09-11",
   "apply_end": "2026-09-22T14:00",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "Bow(IPU)"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "Bow(IPU)",
     "qty": "8장",
     "qty_tokens": "8장",
     "vram": "",
     "line": "1트랙 BOW BOW*8장 동적(Backend.ai) 기본 50TB"
    }
   ],
   "scale": [],
   "cost": [
    {
     "audience": "산업계",
     "text": "BOW 자원은 무상지원으로 별도 이용료 없음"
    }
   ],
   "usage_period": {
    "text": "지원기간 협약체결일 ~ ’26. 12.",
    "start": null,
    "end": null
   },
   "summary": "인공지능산업융합사업단(AICA)에서는 AI데이터센터에서 확보한 컴퓨팅 자원을 활용할 이용자 모집을 추진하오니 관심 있는 분들의 많은 지원 바랍니다.",
   "attachments": [
    {
     "name": "1. [공고문] 2026년 AI 데이터센터 서비스 이용자 정기모집(추가 2차) 공고문.pdf",
     "url": "https://www.aica-gj.kr/mod/board/boardDownload.php?fileIdx=2135&boardNo=business"
    }
   ],
   "links": [
    {
     "label": "인공지능산업융합사업단(AICA)",
     "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=2&category=&searchText=&searchType=&action=Read&idx=2920",
     "source": "aica_gj_kr"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aiinfrahub",
   "source_label": "국가 AI컴퓨팅자원 지원포털",
   "org": "과기정통부·NIPA·KAIT",
   "uid": "aiinfrahub-06",
   "title": "[접수마감] 2026년도 「첨단 GPU 활용 지원 사업」 베타서비스 참여자 모집 공고문",
   "program": "「첨단 GPU 활용 지원 사업」",
   "url": "https://aiinfrahub.kr/project/06",
   "posted": "2026-10-23",
   "apply_start": "2026-10-23T15:00",
   "apply_end": "2026-10-28T15:00",
   "closed_hint": true,
   "audience": "user",
   "gpu_models": [
    "B300"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "B300",
     "qty": "최소 1서버 ~ 최대 4서버",
     "qty_tokens": "1서버 / 4서버",
     "vram": "",
     "line": "B300 — 최소 1서버 ~ 최대 4서버"
    },
    {
     "model": "B300",
     "qty": "서버 60대(480장)",
     "qty_tokens": "60대 / 480장",
     "vram": "",
     "line": "○ (지원규모) B300 서버 60대(480장)"
    }
   ],
   "scale": [
    "(지원규모) B300 서버 60대(480장)"
   ],
   "cost": [
    {
     "audience": "",
     "text": "(비용) 자부담금 전액 면제(무상 지원)"
    }
   ],
   "usage_period": {
    "text": "",
    "start": null,
    "end": null
   },
   "summary": "「첨단 GPU 활용 지원 사업」베타서비스 참여자 모집 공고문",
   "attachments": [
    {
     "name": "2026년도 「첨단 GPU 활용 지원 사업」 베타서비스 참여자 모집 공고문.hwp",
     "url": "https://aiinfrahub.kr/api/attach/1224?fileName=2026%EB%85%84%EB%8F%84%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EB%B2%A0%ED%83%80%EC%84%9C%EB%B9%84%EC%8A%A4%20%EC%B0%B8%EC%97%AC%EC%9E%90%20%EB%AA%A8%EC%A7%91%20%EA%B3%B5%EA%B3%A0%EB%AC%B8.hwp"
    },
    {
     "name": "(붙임) 「첨단 GPU 활용 지원 사업」 베타서비스 참여자 모집 공고문.hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=YvR7m4YY1ahkHaYjU7slng==&fileTy=ATTACH&fileNo=q7hrpS4TBbryl^Lh4gvfqw=="
    }
   ],
   "links": [
    {
     "label": "국가 AI컴퓨팅자원 지원포털",
     "url": "https://aiinfrahub.kr/project/06",
     "source": "aiinfrahub"
    },
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/17006",
     "source": "nipa"
    }
   ],
   "also_on": [
    "정보통신산업진흥원(NIPA)"
   ],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aiinfrahub",
   "source_label": "국가 AI컴퓨팅자원 지원포털",
   "org": "과기정통부·NIPA·KAIT",
   "uid": "aiinfrahub-07",
   "title": "[접수마감] 2026년 「첨단 GPU 활용 지원 사업」 베타서비스 참여자 모집 공고",
   "program": "「첨단 GPU 활용 지원 사업」",
   "url": "https://aiinfrahub.kr/project/07",
   "posted": "2026-11-19",
   "apply_start": "2026-11-19T11:40",
   "apply_end": "2026-11-24T15:00",
   "closed_hint": true,
   "audience": "user",
   "gpu_models": [
    "B300"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "B300",
     "qty": "최소 2서버 ~ 최대 8서버",
     "qty_tokens": "2서버 / 8서버",
     "vram": "",
     "line": "B300 — 최소 2서버 ~ 최대 8서버"
    },
    {
     "model": "B300",
     "qty": "서버 62대(496장)",
     "qty_tokens": "62대 / 496장",
     "vram": "",
     "line": "○ (지원규모) B300 서버 62대(496장) (산업계, 학계·연구계 2트랙 선정·지원)"
    }
   ],
   "scale": [
    "(지원규모) B300 서버 62대(496장) (산업계, 학계·연구계 2트랙 선정·지원)"
   ],
   "cost": [
    {
     "audience": "",
     "text": "(비용) 자부담금 전액 면제(무상 지원)"
    }
   ],
   "usage_period": {
    "text": "",
    "start": null,
    "end": null
   },
   "summary": "「첨단 GPU 활용 지원 사업」베타서비스 참여자 모집 공고",
   "attachments": [
    {
     "name": "(붙임) 「첨단 GPU 활용 지원 사업」 베타서비스 참여자 모집 공고문.hwp",
     "url": "https://aiinfrahub.kr/api/attach/1566?fileName=%28%EB%B6%99%EC%9E%84%29%20%E3%80%8C%EC%B2%A8%EB%8B%A8%20GPU%20%ED%99%9C%EC%9A%A9%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%E3%80%8D%20%EB%B2%A0%ED%83%80%EC%84%9C%EB%B9%84%EC%8A%A4%20%EC%B0%B8%EC%97%AC%EC%9E%90%20%EB%AA%A8%EC%A7%91%20%EA%B3%B5%EA%B3%A0%EB%AC%B8.hwp"
    },
    {
     "name": "2026년 「첨단 GPU 활용 지원 사업」 베타서비스 참여자 모집 공고문.hwpx",
     "url": "https://www.nipa.kr/comm/getFile?srvcId=BBSTY1&upperNo=r74pphvYfH8lS1IPTzF6cQ==&fileTy=ATTACH&fileNo=JsWASOXVOD^quD6ySYpNHQ=="
    }
   ],
   "links": [
    {
     "label": "국가 AI컴퓨팅자원 지원포털",
     "url": "https://aiinfrahub.kr/project/07",
     "source": "aiinfrahub"
    },
    {
     "label": "정보통신산업진흥원(NIPA)",
     "url": "https://www.nipa.kr/home/2-2/16976",
     "source": "nipa"
    }
   ],
   "also_on": [
    "정보통신산업진흥원(NIPA)"
   ],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aica_gj_kr",
   "source_label": "인공지능산업융합사업단(AICA)",
   "org": "광주광역시 · AICA",
   "uid": "aica_gj_kr-httpswwwaica-gjkrsubphpPID0201pagecatego",
   "title": "2027년『AI 데이터센터 서비스』이용자 정기모집(1트랙) 모집공고",
   "program": "인공지능산업융합사업단(AICA)",
   "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=&category=&searchText=&searchType=&action=Read&idx=2952",
   "posted": "2026-11-13",
   "apply_start": "2026-11-13",
   "apply_end": "2026-12-04T14:00",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "H100"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "H100",
     "qty": "8장",
     "qty_tokens": "1노드 / 8장",
     "vram": "",
     "line": "※ 1노드(H100 8장) 이상 고용량 자원 신청시 SSD 10TB 이상 추가 제공 (그 외 유상 이용가능)"
    }
   ],
   "scale": [],
   "cost": [
    {
     "audience": "",
     "text": "H100 (1장) 30만원/월 15만원/월"
    },
    {
     "audience": "",
     "text": "HPC (1장) 30만원/월 15만원/월"
    },
    {
     "audience": "",
     "text": "(1PF 월 480만원)"
    }
   ],
   "usage_period": {
    "text": "o (지원기간) ’27. 1. ~ ’27. 12. ※ 구분별상이",
    "start": null,
    "end": null
   },
   "summary": "인공지능산업융합사업단(AICA)에서는 인공지능 융복합단지 조성 활성화를 위해 AI 데이터센터에서 확보한 컴퓨팅자원을 활용할",
   "attachments": [
    {
     "name": "[공고문] 2027년 AI 데이터센터 서비스 이용자 정기모집 공고문(1트랙).pdf",
     "url": "https://www.aica-gj.kr/mod/board/boardDownload.php?fileIdx=2243&boardNo=business"
    }
   ],
   "links": [
    {
     "label": "인공지능산업융합사업단(AICA)",
     "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=&category=&searchText=&searchType=&action=Read&idx=2952",
     "source": "aica_gj_kr"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "ksc",
   "source_label": "국가슈퍼컴퓨팅센터(KSC)",
   "org": "KISTI 국가슈퍼컴퓨팅본부",
   "uid": "ksc-143",
   "title": "[안내] 2026년 GPU 기반 최적병렬화 공모",
   "program": "국가슈퍼컴퓨팅센터(KSC)",
   "url": "https://www.ksc.re.kr/notice/gjsh/gjsh/view?gjshkey=143",
   "posted": "2026-03-05",
   "apply_start": "2026-03-09",
   "apply_end": "2026-03-23",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [],
   "unknown_models": [],
   "gpu_specs": [],
   "scale": [],
   "cost": [],
   "usage_period": {
    "text": ">> 지원기간: 2026/04/13 ~ 2026/11/30",
    "start": "2026-04-13",
    "end": "2026-11-30"
   },
   "summary": "국가슈퍼컴퓨팅본부에서는 KISTI 슈퍼컴퓨터 사용자지원 정책에 따라 계산과학/공학 분야의 연구를 위해 대규모 병렬 계산 또는 첨단 계산 기법을 필요로 하는 슈퍼컴퓨터 사용자들을 지원하고 있습니다.",
   "attachments": [],
   "links": [
    {
     "label": "국가슈퍼컴퓨팅센터(KSC)",
     "url": "https://www.ksc.re.kr/notice/gjsh/gjsh/view?gjshkey=143",
     "source": "ksc"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "seoulaihub",
   "source_label": "서울 AI 허브",
   "org": "서울특별시 · 서울 AI 허브",
   "uid": "seoulaihub-00000001702026000018",
   "title": "[서울 AI 허브] 2026 상반기 서울 AI 허브 고성능 컴퓨팅 인프라 지원사업 참여기업 모집 공고(~5/8)",
   "program": "2026 상반기 서울 AI 허브 고성능 컴퓨팅 인프라 지원사업",
   "url": "https://www.seoulaihub.kr/board/board_basic/board_detail.asp?scrID=0000000170&pageNum=4&subNum=1&ssubNum=1&page=1&bd_num=00000001702026000018&act=view&s_string=",
   "posted": "2026-04-14",
   "apply_start": "2026-04-14",
   "apply_end": "2026-05-08",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "A100",
    "H100"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "A100",
     "qty": "2장",
     "qty_tokens": "2장",
     "vram": "",
     "line": "□A100( 2장 )"
    }
   ],
   "scale": [
    "선정규모 : 상반기 50~80개사 내외 (`26년 총 100개사 내외 선정 예정) ※ 평가에 따라 선정규모 변동될 수 있음"
   ],
   "cost": [
    {
     "audience": "",
     "text": "- (Track 1, 고도화 지원) 6천만원 / (Track 2, 초기·검증 지원) 1천만원"
    },
    {
     "audience": "",
     "text": "16개사 내외/연, 6천만원"
    },
    {
     "audience": "",
     "text": "84개사 내외/연, 1천만원"
    }
   ],
   "usage_period": {
    "text": "사업기간 내(2026.06. ~ 2026.10.) 월 단위로 기재하며, 결과보고시 실제 서비스 사용기간으로 기산예정, 선정 후 자원사용이 없는 경우 자원이 회수될 수 있음",
    "start": null,
    "end": null
   },
   "summary": "[서울 AI 허브] 2026 상반기 서울 AI 허브 고성능 컴퓨팅 인프라 지원사업 참여기업 모집 공고(~5/8)",
   "attachments": [
    {
     "name": "[공고문__붙임1_4]2026년_AI_기업_고성능_컴퓨팅_인프라_지원사업_참여기업_모집공고.hwp",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=%5B%EA%B3%B5%EA%B3%A0%EB%AC%B8__%EB%B6%99%EC%9E%841_4%5D2026%EB%85%84_AI_%EA%B8%B0%EC%97%85_%EA%B3%A0%EC%84%B1%EB%8A%A5_%EC%BB%B4%ED%93%A8%ED%8C%85_%EC%9D%B8%ED%94%84%EB%9D%BC_%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85_%EC%B0%B8%EC%97%AC%EA%B8%B0%EC%97%85_%EB%AA%A8%EC%A7%91%EA%B3%B5%EA%B3%A0.hwp&file_full_name=00000001702026000018_file1.hwp&folder=0000000170"
    },
    {
     "name": "[공고문__붙임1_4]2026년_AI_기업_고성능_컴퓨팅_인프라_지원사업_참여기업_모집공고.pdf",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=%5B%EA%B3%B5%EA%B3%A0%EB%AC%B8__%EB%B6%99%EC%9E%841_4%5D2026%EB%85%84_AI_%EA%B8%B0%EC%97%85_%EA%B3%A0%EC%84%B1%EB%8A%A5_%EC%BB%B4%ED%93%A8%ED%8C%85_%EC%9D%B8%ED%94%84%EB%9D%BC_%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85_%EC%B0%B8%EC%97%AC%EA%B8%B0%EC%97%85_%EB%AA%A8%EC%A7%91%EA%B3%B5%EA%B3%A0.pdf&file_full_name=00000001702026000018_file2.pdf&folder=0000000170"
    },
    {
     "name": "[붙임5]_2026_AI_기업_고성능_컴퓨팅_인프라_지원사업_대면평가_양식.pptx",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=%5B%EB%B6%99%EC%9E%845%5D_2026_AI_%EA%B8%B0%EC%97%85_%EA%B3%A0%EC%84%B1%EB%8A%A5_%EC%BB%B4%ED%93%A8%ED%8C%85_%EC%9D%B8%ED%94%84%EB%9D%BC_%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85_%EB%8C%80%EB%A9%B4%ED%8F%89%EA%B0%80_%EC%96%91%EC%8B%9D.pptx&file_full_name=00000001702026000018_file3.pptx&folder=0000000170"
    },
    {
     "name": "2026_상반기_고성능컴퓨팅지원사업_포스터_최종_.jpg",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=2026_%EC%83%81%EB%B0%98%EA%B8%B0_%EA%B3%A0%EC%84%B1%EB%8A%A5%EC%BB%B4%ED%93%A8%ED%8C%85%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85_%ED%8F%AC%EC%8A%A4%ED%84%B0_%EC%B5%9C%EC%A2%85_.jpg&file_full_name=00000001702026000018_file4.jpg&folder=0000000170"
    }
   ],
   "links": [
    {
     "label": "서울 AI 허브",
     "url": "https://www.seoulaihub.kr/board/board_basic/board_detail.asp?scrID=0000000170&pageNum=4&subNum=1&ssubNum=1&page=1&bd_num=00000001702026000018&act=view&s_string=",
     "source": "seoulaihub"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "seoulaihub",
   "source_label": "서울 AI 허브",
   "org": "서울특별시 · 서울 AI 허브",
   "uid": "seoulaihub-00000001702026000027",
   "title": "[서울 AI 허브] 2026 하반기 서울 AI 허브 고성능 컴퓨팅 인프라 지원사업 참여기업 모집 (~7/3 18:00)",
   "program": "2026 하반기 서울 AI 허브 고성능 컴퓨팅 인프라 지원사업",
   "url": "https://www.seoulaihub.kr/board/board_basic/board_detail.asp?scrID=0000000170&pageNum=4&subNum=1&ssubNum=1&page=1&bd_num=00000001702026000027&act=view&s_string=",
   "posted": "2026-06-01",
   "apply_start": "2026-06-01T12:00",
   "apply_end": "2026-07-03",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "A100",
    "H100",
    "H200",
    "B200",
    "B300",
    "L4",
    "L40S",
    "V100",
    "T4",
    "A10"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "A100",
     "qty": "2장",
     "qty_tokens": "2장",
     "vram": "",
     "line": "□A100( 2장 )"
    }
   ],
   "scale": [
    "선정규모 : 하반기 39개사 내외 ※ 평가에 따라 선정규모 변동될 수 있음",
    "지원규모 4개사 내외, 최대 6천만원 상당 35개사 내외, 최대 1천만원 상당"
   ],
   "cost": [
    {
     "audience": "",
     "text": "(Track 1, 고도화 지원) 6천만원 상당 / (Track 2, 초기·검증 지원) 1천만원 상당"
    },
    {
     "audience": "",
     "text": "지원규모 4개사 내외, 최대 6천만원 상당 35개사 내외, 최대 1천만원 상당"
    }
   ],
   "usage_period": {
    "text": "사업기간 내(2026.07. ~ 2026.10.) 월 단위로 기재하며, 결과보고시 실제 서비스 사용기간으로 기산예정, 선정 후 자원사용이 없는 경우 자원이 회수될 수 있음",
    "start": null,
    "end": null
   },
   "summary": "[서울 AI 허브] 2026 하반기 서울 AI 허브 고성능 컴퓨팅 인프라 지원사업 참여기업 모집 (~7/3 18:00)",
   "attachments": [
    {
     "name": "[수정공고문__붙임1_4]2026_하반기_서울_AI_허브_고성능_컴퓨팅_인프라_지원사업_참여기업_모집공고.hwp",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=%5B%EC%88%98%EC%A0%95%EA%B3%B5%EA%B3%A0%EB%AC%B8__%EB%B6%99%EC%9E%841_4%5D2026_%ED%95%98%EB%B0%98%EA%B8%B0_%EC%84%9C%EC%9A%B8_AI_%ED%97%88%EB%B8%8C_%EA%B3%A0%EC%84%B1%EB%8A%A5_%EC%BB%B4%ED%93%A8%ED%8C%85_%EC%9D%B8%ED%94%84%EB%9D%BC_%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85_%EC%B0%B8%EC%97%AC%EA%B8%B0%EC%97%85_%EB%AA%A8%EC%A7%91%EA%B3%B5%EA%B3%A0.hwp&file_full_name=00000001702026000027_file1.hwp&folder=0000000170"
    },
    {
     "name": "[붙임5]_사업계획서_대면평가_발표_자료_양식____2026_하반기_AI_기업_고성능_컴퓨팅_인프라_지원사업.pptx",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=%5B%EB%B6%99%EC%9E%845%5D_%EC%82%AC%EC%97%85%EA%B3%84%ED%9A%8D%EC%84%9C_%EB%8C%80%EB%A9%B4%ED%8F%89%EA%B0%80_%EB%B0%9C%ED%91%9C_%EC%9E%90%EB%A3%8C_%EC%96%91%EC%8B%9D____2026_%ED%95%98%EB%B0%98%EA%B8%B0_AI_%EA%B8%B0%EC%97%85_%EA%B3%A0%EC%84%B1%EB%8A%A5_%EC%BB%B4%ED%93%A8%ED%8C%85_%EC%9D%B8%ED%94%84%EB%9D%BC_%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85.pptx&file_full_name=00000001702026000027_file2.pptx&folder=0000000170"
    },
    {
     "name": "[붙임6_7]_제공자원_목록__자주묻는질문.pdf",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=%5B%EB%B6%99%EC%9E%846_7%5D_%EC%A0%9C%EA%B3%B5%EC%9E%90%EC%9B%90_%EB%AA%A9%EB%A1%9D__%EC%9E%90%EC%A3%BC%EB%AC%BB%EB%8A%94%EC%A7%88%EB%AC%B8.pdf&file_full_name=00000001702026000027_file3.pdf&folder=0000000170"
    }
   ],
   "links": [
    {
     "label": "서울 AI 허브",
     "url": "https://www.seoulaihub.kr/board/board_basic/board_detail.asp?scrID=0000000170&pageNum=4&subNum=1&ssubNum=1&page=1&bd_num=00000001702026000027&act=view&s_string=",
     "source": "seoulaihub"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aica_gj_kr",
   "source_label": "인공지능산업융합사업단(AICA)",
   "org": "광주광역시 · AICA",
   "uid": "aica_gj_kr-httpswwwaica-gjkrsubphpPID0201page3categ",
   "title": "2026년 국가 AI데이터센터 고도화 사업 이용자 추가모집(상시3차) 공고",
   "program": "인공지능산업융합사업단(AICA)",
   "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=3&category=&searchText=&searchType=&action=Read&idx=2883",
   "posted": "2026-07-20",
   "apply_start": "2026-07-16",
   "apply_end": "2026-08-05",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "B200"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "B200",
     "qty": "8장",
     "qty_tokens": "8장",
     "vram": "",
     "line": "2트랙 B200 8장 고정 및 동적할당"
    }
   ],
   "scale": [],
   "cost": [
    {
     "audience": "",
     "text": "2트랙 B200 80만원/1장 40만원/1장"
    },
    {
     "audience": "",
     "text": "구분 가속기 기업분담금 할인 적용(50%) 비고"
    },
    {
     "audience": "",
     "text": "(할인대상) 청년기업 또는 지역기업(관) 의 경우 50% 적용"
    }
   ],
   "usage_period": {
    "text": "o (지원기간) 협약체결일 ~ ’26. 12월(또는 예산소진시까지) ※ 트랙별상이",
    "start": null,
    "end": null
   },
   "summary": "2026년 국가 AI데이터센터 고도화 사업 이용자 추가모집(상시 3차)공고 (2트랙)",
   "attachments": [
    {
     "name": "1. [공고문] 2026년 국가 AI데이터센터 고도화 사업 이용자 추가모집(상시3차) 공고문.pdf",
     "url": "https://www.aica-gj.kr/mod/board/boardDownload.php?fileIdx=2073&boardNo=business"
    }
   ],
   "links": [
    {
     "label": "인공지능산업융합사업단(AICA)",
     "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=3&category=&searchText=&searchType=&action=Read&idx=2883",
     "source": "aica_gj_kr"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "aica_gj_kr",
   "source_label": "인공지능산업융합사업단(AICA)",
   "org": "광주광역시 · AICA",
   "uid": "aica_gj_kr-httpswwwaica-gjkrsubphpPID0201page3categ",
   "title": "2026년 국가 AI 데이터센터 고도화 시험·평가 모집 공고",
   "program": "인공지능산업융합사업단(AICA)",
   "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=3&category=&searchText=&searchType=&action=Read&idx=2893",
   "posted": "2026-08-06",
   "apply_start": "2026-08-06",
   "apply_end": "2026-08-19",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "B300"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "B300",
     "qty": "1 기존 자원 사용 플랫폼과 신규자원 “Clunix” 플랫폼 간 기능·사용성 비교 -",
     "qty_tokens": "1 기",
     "vram": "",
     "line": "4 B300에서 오히려 성능이 하락하거나 실패한 케이스 및 그 원인 ④ 시험·평가계획 — 1 기존 자원 사용 플랫폼과 신규자원 “Clunix” 플랫폼 간 기능·사용성 비교 -"
    },
    {
     "model": "B300",
     "qty": "8장",
     "qty_tokens": "8장",
     "vram": "",
     "line": "B300 B300*8장 고정할당 기본 10TB SSD 제공"
    }
   ],
   "scale": [],
   "cost": [
    {
     "audience": "",
     "text": "B300의 기업분담금은 640만원(월 기준)이며, 패널티 시 이용기간을 산정하여 부과"
    }
   ],
   "usage_period": {
    "text": "o (지원기간) ’26. 9. ~ 12. * 지원기간은 선정·협약일정에 따라 일부 변동 가능",
    "start": null,
    "end": null
   },
   "summary": "AI데이터센터에서 확보한 컴퓨팅 자원을 활용할 이용자 모집을 추진하오니 관심 있는 분들의 많은 지원 바랍니다.",
   "attachments": [
    {
     "name": "[공고문] [2026년] 국가 AI데이터센터 고도화 이용자 시험· 평가 모집 공고문.pdf",
     "url": "https://www.aica-gj.kr/mod/board/boardDownload.php?fileIdx=2088&boardNo=business"
    }
   ],
   "links": [
    {
     "label": "인공지능산업융합사업단(AICA)",
     "url": "https://www.aica-gj.kr/sub.php?PID=0201&page=3&category=&searchText=&searchType=&action=Read&idx=2893",
     "source": "aica_gj_kr"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "seoulaihub",
   "source_label": "서울 AI 허브",
   "org": "서울특별시 · 서울 AI 허브",
   "uid": "seoulaihub-00000001702026000049",
   "title": "(~9/16) 서울 AI 허브 X 서울대학교병원 KHDP GPU 컴퓨팅 인프라 지원사업 참여기업 모집",
   "program": "서울 AI 허브 X 서울대학교병원 KHDP GPU 컴퓨팅 인프라 지원사업",
   "url": "https://www.seoulaihub.kr/board/board_basic/board_detail.asp?scrID=0000000170&pageNum=4&subNum=1&ssubNum=1&page=1&bd_num=00000001702026000049&act=view&s_string=",
   "posted": "2026-09-02",
   "apply_start": "2026-09-02",
   "apply_end": "2026-09-16",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "L4",
    "L40S",
    "A5000",
    "A6000",
    "A6000 Ada"
   ],
   "unknown_models": [],
   "gpu_specs": [
    {
     "model": "L4",
     "qty": "1대, 2대, 4대",
     "qty_tokens": "1대 / 2대 / 4대",
     "vram": "24GB",
     "line": "NCP L4 24GB 1대, 2대, 4대"
    },
    {
     "model": "L40S",
     "qty": "1대, 2대, 4대",
     "qty_tokens": "1대 / 2대 / 4대",
     "vram": "48GB",
     "line": "NCP L40S 48GB 1대, 2대, 4대"
    },
    {
     "model": "A5000",
     "qty": "1대, 2대, 4대",
     "qty_tokens": "1대 / 2대 / 4대",
     "vram": "24GB",
     "line": "클리오니 A5000 24GB 1대, 2대, 4대"
    },
    {
     "model": "A6000",
     "qty": "1대, 2대, 4대",
     "qty_tokens": "1대 / 2대 / 4대",
     "vram": "48GB",
     "line": "클리오니 A6000 48GB 1대, 2대, 4대"
    },
    {
     "model": "A6000 Ada",
     "qty": "1대, 2대, 4대",
     "qty_tokens": "1대 / 2대 / 4대",
     "vram": "48GB",
     "line": "클리오니 A6000 Ada 48GB 1대, 2대, 4대"
    }
   ],
   "scale": [
    "지원내용(선정 규모) 총 5개사 ※ 평가에 따라 선정규모 변동될 수 있음",
    "m (선정 규모) 총 5개사 ※ 평가에 따라 선정규모 변동될 수 있음"
   ],
   "cost": [
    {
     "audience": "",
     "text": "(지원 내용) 기업당 최대 2,000만 원 상당 GPU 크레딧"
    }
   ],
   "usage_period": {
    "text": "(지원 기간) 2026. 10. 12. ~ 2027. 1. 11. (약 3개월)",
    "start": "2026-10-12",
    "end": "2027-01-11"
   },
   "summary": "(~9/16) 서울 AI 허브 X 서울대학교병원 KHDP GPU 컴퓨팅 인프라 지원사업 참여기업 모집",
   "attachments": [
    {
     "name": "[공고문]서울_AI_허브_X_서울대학교병원_KHDP_GPU_컴퓨팅_인프라_지원사업_참여기업_모집_공고.pdf",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=%5B%EA%B3%B5%EA%B3%A0%EB%AC%B8%5D%EC%84%9C%EC%9A%B8_AI_%ED%97%88%EB%B8%8C_X_%EC%84%9C%EC%9A%B8%EB%8C%80%ED%95%99%EA%B5%90%EB%B3%91%EC%9B%90_KHDP_GPU_%EC%BB%B4%ED%93%A8%ED%8C%85_%EC%9D%B8%ED%94%84%EB%9D%BC_%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85_%EC%B0%B8%EC%97%AC%EA%B8%B0%EC%97%85_%EB%AA%A8%EC%A7%91_%EA%B3%B5%EA%B3%A0.pdf&file_full_name=00000001702026000049_file1.pdf&folder=0000000170"
    },
    {
     "name": "[붙임1_3]서울_AI_허브_X_서울대학교병원_KHDP_GPU_컴퓨팅_인프라_지원사업.hwpx",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=%5B%EB%B6%99%EC%9E%841_3%5D%EC%84%9C%EC%9A%B8_AI_%ED%97%88%EB%B8%8C_X_%EC%84%9C%EC%9A%B8%EB%8C%80%ED%95%99%EA%B5%90%EB%B3%91%EC%9B%90_KHDP_GPU_%EC%BB%B4%ED%93%A8%ED%8C%85_%EC%9D%B8%ED%94%84%EB%9D%BC_%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85.hwpx&file_full_name=00000001702026000049_file2.hwpx&folder=0000000170"
    },
    {
     "name": "서울AI허브_KHDP_GPU_지원사업_포스터.jpg",
     "url": "https://www.seoulaihub.kr/include/download.asp?file_name=%EC%84%9C%EC%9A%B8AI%ED%97%88%EB%B8%8C_KHDP_GPU_%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85_%ED%8F%AC%EC%8A%A4%ED%84%B0.jpg&file_full_name=00000001702026000049_file3.jpg&folder=0000000170"
    }
   ],
   "links": [
    {
     "label": "서울 AI 허브",
     "url": "https://www.seoulaihub.kr/board/board_basic/board_detail.asp?scrID=0000000170&pageNum=4&subNum=1&ssubNum=1&page=1&bd_num=00000001702026000049&act=view&s_string=",
     "source": "seoulaihub"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "kisti",
   "source_label": "한국과학기술정보연구원(KISTI)",
   "org": "과기정통부 · KISTI",
   "uid": "kisti-httpswwwkistirekrnotificationspostnotice",
   "title": "국가슈퍼컴퓨터 6호기 「한강」 베타서비스 사용자 모집 공고",
   "program": "한국과학기술정보연구원(KISTI)",
   "url": "https://www.kisti.re.kr/notifications/post/notice/7107",
   "posted": "2026-09-09",
   "apply_start": null,
   "apply_end": "2026-10-08",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [],
   "unknown_models": [],
   "gpu_specs": [],
   "scale": [],
   "cost": [],
   "usage_period": {
    "text": "운영기간 월 ∼ 일 주",
    "start": null,
    "end": null
   },
   "summary": "한국과학기술정보연구원은 초거대 AI 연구, 고성능컴퓨팅 기반 첨단 과학기술 연구개발, 산업혁신을 위한 기술개발 등 다양한 분야의 연구를 지원하기 위해 국가슈퍼컴퓨터 6호기 「한강」을 구축 중에 있습니다. 이에 정식 자원 제공에 앞서 연구자들이 신규 슈퍼컴퓨팅 자원을 직접 활용하고 다양한 연구 분야에서의 활용 가능성을 확인할 수 있도록 베타서비스를 운영하오니",
   "attachments": [
    {
     "name": "(붙임1) 국가슈퍼컴퓨터 6호기 베타서비스 모집 공고.pdf",
     "url": "https://www.kisti.re.kr/fatt/3f8e1607a1830d.pdf"
    },
    {
     "name": "(붙임2) 국가슈퍼컴퓨터 6호기 베타서비스 공모안내서.pdf",
     "url": "https://www.kisti.re.kr/fatt/3f8e1607a5028e.pdf"
    }
   ],
   "links": [
    {
     "label": "한국과학기술정보연구원(KISTI)",
     "url": "https://www.kisti.re.kr/notifications/post/notice/7107",
     "source": "kisti"
    },
    {
     "label": "국가슈퍼컴퓨팅센터(KSC)",
     "url": "https://www.ksc.re.kr/notice/gjsh/gjsh/view?gjshkey=151",
     "source": "ksc"
    }
   ],
   "also_on": [
    "국가슈퍼컴퓨팅센터(KSC)"
   ],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "kisti",
   "source_label": "한국과학기술정보연구원(KISTI)",
   "org": "과기정통부 · KISTI",
   "uid": "kisti-httpswwwkistirekrnotificationspostnotice",
   "title": "분야별 초고성능컴퓨팅센터 지정 공고",
   "program": "한국과학기술정보연구원(KISTI)",
   "url": "https://www.kisti.re.kr/notifications/post/notice/7108",
   "posted": "2026-09-10",
   "apply_start": "2026-09-10",
   "apply_end": "2026-10-12",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [],
   "unknown_models": [],
   "gpu_specs": [],
   "scale": [],
   "cost": [],
   "usage_period": {
    "text": "",
    "start": null,
    "end": null
   },
   "summary": "과학기술정보통신부는 초고성능컴퓨터의 전문적 활용이 필요한 과학기술분야에 대한 분야별 초고성능컴퓨팅센터(이하, 전문센터) 지정을 아래와 같이 공고하오니 관심 있는 기관의 많은 관심과 참여 바랍니다.",
   "attachments": [
    {
     "name": "분야별 초고성능컴퓨팅센터 지정 공고.hwpx",
     "url": "https://www.kisti.re.kr/fatt/3f8ee280ca87ac.hwpx"
    },
    {
     "name": "분야별 초고성능컴퓨팅센터 지정 공고.hwp",
     "url": "https://www.kisti.re.kr/fatt/3f8ee280c677e1.hwp"
    }
   ],
   "links": [
    {
     "label": "한국과학기술정보연구원(KISTI)",
     "url": "https://www.kisti.re.kr/notifications/post/notice/7108",
     "source": "kisti"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "kisti",
   "source_label": "한국과학기술정보연구원(KISTI)",
   "org": "과기정통부 · KISTI",
   "uid": "kisti-httpswwwkistirekrnotificationspostnotice",
   "title": "2026년도 국가슈퍼컴퓨터 6호기 「한강」 혁신지원사업 사용자 모집 공고",
   "program": "한국과학기술정보연구원(KISTI)",
   "url": "https://www.kisti.re.kr/notifications/post/notice/7106",
   "posted": "2026-09-09",
   "apply_start": null,
   "apply_end": "2026-10-16",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "GH200",
    "H100"
   ],
   "unknown_models": [],
   "gpu_specs": [],
   "scale": [],
   "cost": [],
   "usage_period": {
    "text": "한국과학기술정보연구원은 인공지능 및 과학기술 연구와 산업혁신을 위해 필수적인 슈퍼컴퓨팅 자원을 지원하는 「2026년 국가슈퍼컴퓨터 6호기 혁신지원사업」의 사용자를 모집하오니, 자원 이용을 희망하는 신청자(국내 기관 재직 연구자)의 많은 신청 바랍니다.",
    "start": null,
    "end": null
   },
   "summary": "한국과학기술정보연구원은 인공지능 및 과학기술 연구와 산업혁신을 위해 필수적인 슈퍼컴퓨팅 자원을 지원하는 「2026년 국가슈퍼컴퓨터 6호기 혁신지원사업」의 사용자를 모집하오니, 자원 이용을 희망하는 신청자(국내 기관 재직 연구자)의 많은 신청 바랍니다.",
   "attachments": [
    {
     "name": "(붙임1) 국가슈퍼컴퓨터 6호기 혁신지원사업 사용자 모집 공고.pdf",
     "url": "https://www.kisti.re.kr/fatt/3f8e1593639e00.pdf"
    },
    {
     "name": "(붙임2) 국가슈퍼컴퓨터 6호기 혁신지원사업 공모안내서.pdf",
     "url": "https://www.kisti.re.kr/fatt/3f8e15936950c4.pdf"
    }
   ],
   "links": [
    {
     "label": "한국과학기술정보연구원(KISTI)",
     "url": "https://www.kisti.re.kr/notifications/post/notice/7106",
     "source": "kisti"
    },
    {
     "label": "국가슈퍼컴퓨팅센터(KSC)",
     "url": "https://www.ksc.re.kr/notice/gjsh/gjsh/view?gjshkey=150",
     "source": "ksc"
    }
   ],
   "also_on": [
    "국가슈퍼컴퓨팅센터(KSC)"
   ],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  },
  {
   "source": "ksc",
   "source_label": "국가슈퍼컴퓨팅센터(KSC)",
   "org": "KISTI 국가슈퍼컴퓨팅본부",
   "uid": "ksc-153",
   "title": "슈퍼컴퓨터 5호기 초고성능컴퓨팅 기반 RnD 혁신지원 프로그램(2026년 2차) 공고 (only 뉴론)",
   "program": "국가슈퍼컴퓨팅센터(KSC)",
   "url": "https://www.ksc.re.kr/notice/gjsh/gjsh/view?gjshkey=153",
   "posted": "2026-09-14",
   "apply_start": "2026-09-28T09:00",
   "apply_end": "2026-10-16",
   "closed_hint": false,
   "audience": "user",
   "gpu_models": [
    "H200",
    "H100",
    "A100",
    "V100"
   ],
   "unknown_models": [],
   "gpu_specs": [],
   "scale": [],
   "cost": [],
   "usage_period": {
    "text": "",
    "start": null,
    "end": null
   },
   "summary": "슈퍼컴퓨터 5호기 초고성능컴퓨팅 기반 RnD 혁신지원 프로그램(2026년 2차) 공고 (only 뉴론)",
   "attachments": [],
   "links": [
    {
     "label": "국가슈퍼컴퓨팅센터(KSC)",
     "url": "https://www.ksc.re.kr/notice/gjsh/gjsh/view?gjshkey=153",
     "source": "ksc"
    }
   ],
   "also_on": [],
   "status": "closed",
   "dday": null,
   "closing_soon": false
  }
 ]
};
