window.studyCards = {
  "cards": {
    "day1-01": {
      "id": "day1-01",
      "mode": "quiz",
      "meta": "第 1 天・第 01 題",
      "front": "薪資資料遭未授權人員讀取，內容與服務未受影響。哪項安全目標直接受損？",
      "options": [
        "可用性",
        "機密性",
        "完整性",
        "不可否認性"
      ],
      "answer": "B",
      "term": "機密性",
      "explanation": "未授權的人讀到了薪資。被偷看是機密性，內容被改是完整性，服務用不了是可用性。"
    },
    "day1-02": {
      "id": "day1-02",
      "mode": "quiz",
      "meta": "第 1 天・第 02 題",
      "front": "如何確認下載檔案與發布者提供的原始檔一致？",
      "options": [
        "比對檔案名稱",
        "確認檔案可開啟",
        "比對檔案大小",
        "比對可信來源公布的雜湊值"
      ],
      "answer": "D",
      "term": "雜湊值",
      "explanation": "把下載的檔案重算成一串雜湊值，再和發布者透過可信管道公布的值比對。檔名和檔案大小相同，內容仍可能不同。"
    },
    "day1-03": {
      "id": "day1-03",
      "mode": "quiz",
      "meta": "第 1 天・第 03 題",
      "front": "登入後，系統依角色決定使用者能否核准付款。這個決定屬於什麼？",
      "options": [
        "授權",
        "身分驗證",
        "加密",
        "身分識別"
      ],
      "answer": "A",
      "term": "存取授權",
      "explanation": "登入先確認你是誰。能不能核准付款，要看你的角色被授予哪些權限。"
    },
    "day1-04": {
      "id": "day1-04",
      "mode": "quiz",
      "meta": "第 1 天・第 04 題",
      "front": "哪一組最符合多因素驗證？",
      "options": [
        "密碼＋PIN",
        "密碼＋安全問題",
        "密碼＋硬體安全金鑰",
        "密碼＋另一組密碼"
      ],
      "answer": "C",
      "term": "多因素驗證",
      "explanation": "密碼是你知道的資訊，硬體安全金鑰是你持有的物品。PIN、安全問題和密碼都屬於知識因素。"
    },
    "day1-05": {
      "id": "day1-05",
      "mode": "quiz",
      "meta": "第 1 天・第 05 題",
      "front": "哪項作法最符合最小權限原則？",
      "options": [
        "同部門沿用相同權限",
        "僅授予完成工作所需的權限",
        "先開通完整權限再定期檢查",
        "臨時人員沿用主管帳號"
      ],
      "answer": "B",
      "term": "最小權限",
      "explanation": "工作只需要查資料，就給查詢權限。需要編輯時再依職務授權，讓誤操作或帳號失竊的影響更小。"
    },
    "day1-06": {
      "id": "day1-06",
      "mode": "quiz",
      "meta": "第 1 天・第 06 題",
      "front": "系統有未修補的缺陷，外部人員可能利用該缺陷。兩者分別代表什麼？",
      "options": [
        "弱點、威脅",
        "威脅、弱點",
        "風險、影響",
        "威脅、控制"
      ],
      "answer": "A",
      "term": "弱點與威脅",
      "explanation": "未修補的缺陷是弱點。可能利用缺陷的外部人員是威脅來源。"
    },
    "day1-07": {
      "id": "day1-07",
      "mode": "quiz",
      "meta": "第 1 天・第 07 題",
      "front": "何者最直接降低單一設備故障造成的服務中斷？",
      "options": [
        "資料靜態加密",
        "管理員登入加入 MFA",
        "寄送登入通知",
        "配置備援設備與切換機制"
      ],
      "answer": "D",
      "term": "備援",
      "explanation": "設備故障時，另一台設備要能接手。備援設備搭配可用的切換機制，才能降低中斷的機會。"
    },
    "day1-08": {
      "id": "day1-08",
      "mode": "quiz",
      "meta": "第 1 天・第 08 題",
      "front": "哪項機制可查驗文件簽署者，並檢查簽署後的內容是否遭改動？",
      "options": [
        "檔案壓縮",
        "對稱式加密",
        "數位簽章",
        "檔名加上日期"
      ],
      "answer": "C",
      "term": "數位簽章",
      "explanation": "簽署者用自己的私密金鑰簽署，收件人用經確認的簽署者公開金鑰驗證來源與內容完整性。"
    },
    "day1-09": {
      "id": "day1-09",
      "mode": "quiz",
      "meta": "第 1 天・第 09 題",
      "front": "一般對稱式加密使用什麼進行加密與解密？",
      "options": [
        "公開金鑰與私密金鑰各一把",
        "同一把共享金鑰",
        "兩個對應的雜湊值",
        "一張發證機構核發的憑證"
      ],
      "answer": "B",
      "term": "對稱式加密",
      "explanation": "用同一把金鑰加密和解密，因此要妥善保護這把共享金鑰。"
    },
    "day1-10": {
      "id": "day1-10",
      "mode": "quiz",
      "meta": "第 1 天・第 10 題",
      "front": "每個帳號的密碼使用不同隨機鹽值，主要用意為何？",
      "options": [
        "讓相同密碼產生不同儲存結果",
        "增加密碼傳輸速度",
        "讓系統還原原始密碼",
        "讓密碼跨系統共用"
      ],
      "answer": "A",
      "term": "鹽值",
      "explanation": "鹽值是和密碼一起參與雜湊運算的隨機值。即使兩人使用同一個密碼，不同鹽值也通常會產生不同的儲存結果。"
    },
    "day1-11": {
      "id": "day1-11",
      "mode": "quiz",
      "meta": "第 1 天・第 11 題",
      "front": "哪一項最能體現縱深防禦？",
      "options": [
        "把防護集中在對外防火牆",
        "只提高密碼長度",
        "只在登入時進行驗證",
        "結合身分驗證、網路分段及端點監控"
      ],
      "answer": "D",
      "term": "縱深防禦",
      "explanation": "身分驗證、網路分段和端點監控各守不同的環節。即使其中一層失效，其他防護層仍能發揮作用。"
    },
    "day1-12": {
      "id": "day1-12",
      "mode": "quiz",
      "meta": "第 1 天・第 12 題",
      "front": "若要避免同一人建立廠商資料後又核准付款，最適合做什麼？",
      "options": [
        "帳號鎖定",
        "檔案加密",
        "職務分離",
        "連線逾時"
      ],
      "answer": "C",
      "term": "職務分離",
      "explanation": "由不同人負責建檔和付款核准，避免同一人包辦整條流程。"
    },
    "day1-13": {
      "id": "day1-13",
      "mode": "quiz",
      "meta": "第 1 天・第 13 題",
      "front": "HTTPS 對一般使用者的主要作用是什麼？",
      "options": [
        "保護傳輸並協助驗證連線的網站身分",
        "確保網站刊登的資訊都正確",
        "保護資料在伺服器上永久加密",
        "阻止下載惡意檔案"
      ],
      "answer": "A",
      "term": "HTTPS",
      "explanation": "HTTPS 用 TLS 保護瀏覽器和網站之間的傳輸，網站憑證也能協助確認連線對象。"
    },
    "day1-14": {
      "id": "day1-14",
      "mode": "quiz",
      "meta": "第 1 天・第 14 題",
      "front": "安排員工演練辨識可疑郵件，主要屬於哪類控制？",
      "options": [
        "實體控制",
        "網路控制",
        "密碼控制",
        "人員安全控制"
      ],
      "answer": "D",
      "term": "人員安全控制",
      "explanation": "練習辨識可疑郵件是在提升員工的資安能力，這題按措施的施作對象分類。"
    },
    "day1-15": {
      "id": "day1-15",
      "mode": "quiz",
      "meta": "第 1 天・第 15 題",
      "front": "哪一項最符合零信任的概念？",
      "options": [
        "連到內網即可視為可信",
        "依身分、裝置狀態與資源敏感度評估存取",
        "只管理外部使用者的權限",
        "用固定 IP 取代身分驗證"
      ],
      "answer": "B",
      "term": "零信任",
      "explanation": "每次存取按身分、裝置狀態和資源敏感度等資訊評估。身處內網只是其中一項資訊。"
    },
    "day1-16": {
      "id": "day1-16",
      "mode": "quiz",
      "meta": "第 1 天・第 16 題",
      "front": "系統應採用何種方式儲存使用者密碼？",
      "options": [
        "只做 Base64 編碼",
        "以共享金鑰加密，並和金鑰一起儲存",
        "使用適合密碼儲存的帶鹽單向雜湊",
        "儲存密碼提示供客服查閱"
      ],
      "answer": "C",
      "term": "密碼儲存",
      "explanation": "使用適合儲存密碼的帶鹽單向雜湊。登入時重算並比較結果，系統無須還原原始密碼。"
    },
    "day1-17": {
      "id": "day1-17",
      "mode": "quiz",
      "meta": "第 1 天・第 17 題",
      "front": "哪種資料最適合回答「誰在什麼時間變更了使用者權限」？",
      "options": [
        "網路拓樸圖",
        "資產採購單",
        "備份清冊",
        "可追溯操作者的稽核日誌"
      ],
      "answer": "D",
      "term": "稽核日誌",
      "explanation": "要追查誰、何時、對哪個帳號做了什麼，應查有記錄操作者、時間與動作的稽核日誌。"
    },
    "day1-18": {
      "id": "day1-18",
      "mode": "quiz",
      "meta": "第 1 天・第 18 題",
      "front": "下列何者屬於偵測性控制？",
      "options": [
        "異常登入告警",
        "服務還原",
        "機房門禁",
        "禁止共用管理員帳號"
      ],
      "answer": "A",
      "term": "偵測性控制",
      "explanation": "異常登入告警的作用是發現並通知。還原服務則屬於復原。"
    },
    "day1-19": {
      "id": "day1-19",
      "mode": "quiz",
      "meta": "第 1 天・第 19 題",
      "front": "完成改善措施後，服務仍可能中斷。這是什麼風險？",
      "options": [
        "原始風險",
        "殘餘風險",
        "風險承受度",
        "風險移轉"
      ],
      "answer": "B",
      "term": "殘餘風險",
      "explanation": "已經採取改善措施後仍存在的風險，就是殘餘風險。"
    },
    "day1-20": {
      "id": "day1-20",
      "mode": "quiz",
      "meta": "第 1 天・第 20 題",
      "front": "系統尚未開發時，安全設計團隊應優先完成什麼？",
      "options": [
        "排定上線後的例行修補日",
        "彙整正式環境的操作日誌",
        "界定資料敏感度、角色與安全需求",
        "依開發人員習慣決定權限"
      ],
      "answer": "C",
      "term": "安全需求",
      "explanation": "開發前先確認要保護哪些資料、誰能做什麼，以及有哪些安全要求，才能據此設計系統。"
    },
    "day2-01": {
      "id": "day2-01",
      "mode": "quiz",
      "meta": "第 2 天・第 01 題",
      "front": "已寄出的匯款指示被偷偷改了收款帳號。直接受損的是哪項安全目標？",
      "options": [
        "可用性",
        "機密性",
        "完整性",
        "身分驗證"
      ],
      "answer": "C",
      "term": "完整性",
      "explanation": "匯款指示的收款帳號被修改。考題說內容被改動，就先想到完整性。"
    },
    "day2-02": {
      "id": "day2-02",
      "mode": "quiz",
      "meta": "第 2 天・第 02 題",
      "front": "火災使機房的設備都無法提供服務，資料仍完整保存在異地。使用者首先失去哪項保障？",
      "options": [
        "不可否認性",
        "機密性",
        "完整性",
        "可用性"
      ],
      "answer": "D",
      "term": "可用性",
      "explanation": "備份還在，但使用者現在無法使用服務。可用性關注能不能在需要時取得資料或服務。"
    },
    "day2-03": {
      "id": "day2-03",
      "mode": "quiz",
      "meta": "第 2 天・第 03 題",
      "front": "員工登入後能看薪資名單，卻不能修改。這個差別是由哪個機制決定？",
      "options": [
        "存取授權",
        "資料備援",
        "身分識別",
        "傳輸加密"
      ],
      "answer": "A",
      "term": "存取授權",
      "explanation": "登入驗證身分。能看、不能改，是權限範圍的差別。"
    },
    "day2-04": {
      "id": "day2-04",
      "mode": "quiz",
      "meta": "第 2 天・第 04 題",
      "front": "使用指紋解鎖屬於哪種驗證因素？",
      "options": [
        "生物特徵",
        "持有物品",
        "已知資訊",
        "所在網段"
      ],
      "answer": "A",
      "term": "生物特徵",
      "explanation": "指紋屬於你身體的特徵。密碼是你知道的資訊，實體金鑰是你持有的物品。"
    },
    "day2-05": {
      "id": "day2-05",
      "mode": "quiz",
      "meta": "第 2 天・第 05 題",
      "front": "企業須證明稽核檔未被可接觸檔案的第三方換掉。哪項驗證方式最合適？",
      "options": [
        "比較原檔與複本的副檔名",
        "從同一可改寫資料夾讀取檔案及雜湊值",
        "確認兩份檔案大小一致",
        "使用外部信任來源驗證數位簽章"
      ],
      "answer": "D",
      "term": "可信來源與數位簽章",
      "explanation": "如果同一個資料夾能被改寫，檔案和雜湊值可能一起被替換。應用可信方式確認簽署者的公開金鑰，再驗證檔案的簽章。"
    },
    "day2-06": {
      "id": "day2-06",
      "mode": "quiz",
      "meta": "第 2 天・第 06 題",
      "front": "傳送者用自己的私密金鑰簽署文件，收件者通常以哪把金鑰驗證？",
      "options": [
        "傳送者的私密金鑰",
        "傳送者的公開金鑰",
        "收件者的公開金鑰",
        "收件者的私密金鑰"
      ],
      "answer": "B",
      "term": "簽署者的公開金鑰",
      "explanation": "用傳送者的私密金鑰簽，就用傳送者的公開金鑰驗。用收件者的私密金鑰解密，是另一種情境。"
    },
    "day2-07": {
      "id": "day2-07",
      "mode": "quiz",
      "meta": "第 2 天・第 07 題",
      "front": "使用 TLS 成功連線後，若端點自行將明文匯出到共享資料夾，TLS 對該匯出檔的效力為何？",
      "options": [
        "匯出檔會沿用 TLS 的加密",
        "匯出檔須另行保護",
        "TLS 會自動撤銷共享權限",
        "匯出檔會自動取得數位簽章"
      ],
      "answer": "B",
      "term": "TLS 的保護範圍",
      "explanation": "TLS 保護連線上的資料。接收端把報價單另存成明文後，要靠資料夾的存取權限或檔案加密保護。"
    },
    "day2-08": {
      "id": "day2-08",
      "mode": "quiz",
      "meta": "第 2 天・第 08 題",
      "front": "發現兩個不同輸入產生相同雜湊值，稱為什麼？",
      "options": [
        "金鑰輪替",
        "憑證撤銷",
        "雜湊碰撞",
        "祕密共享"
      ],
      "answer": "C",
      "term": "雜湊碰撞",
      "explanation": "不同的兩份輸入算出同一個雜湊值，這就叫碰撞。"
    },
    "day2-09": {
      "id": "day2-09",
      "mode": "quiz",
      "meta": "第 2 天・第 09 題",
      "front": "一把對稱式金鑰疑似外洩。哪一項應對最直接？",
      "options": [
        "改變加密檔的副檔名",
        "從備份取回同一把金鑰繼續使用",
        "延長原金鑰的有效期限",
        "停止以受影響金鑰保護新資料，輪替並評估已加密資料"
      ],
      "answer": "D",
      "term": "金鑰輪替",
      "explanation": "停止使用疑似外洩的金鑰保護新資料，並換用新金鑰。已用舊金鑰保護的資料也要評估是否可能外洩或需要重新加密。"
    },
    "day2-10": {
      "id": "day2-10",
      "mode": "quiz",
      "meta": "第 2 天・第 10 題",
      "front": "資料傳輸雙方共享祕密，希望檢查訊息完整性及來源。哪種機制符合這兩個目標？",
      "options": [
        "一般無金鑰雜湊",
        "Base64",
        "HMAC",
        "CRC"
      ],
      "answer": "C",
      "term": "HMAC",
      "explanation": "雙方用共享金鑰計算驗證碼，藉此查核訊息是否被改動，以及驗證碼是否由持有金鑰的一方產生。Base64 只是編碼。"
    },
    "day2-11": {
      "id": "day2-11",
      "mode": "quiz",
      "meta": "第 2 天・第 11 題",
      "front": "兩個系統均有同一漏洞，其中一個直接對外且處理重要業務。修補優先順序不同的主要理由是什麼？",
      "options": [
        "漏洞名稱會隨主機變化",
        "有漏洞就必須視為已遭入侵",
        "暴露程度與業務影響不同",
        "風險取決於維護廠商人數"
      ],
      "answer": "C",
      "term": "修補優先順序",
      "explanation": "對外系統較容易被接觸，重要業務出事的損失也較大。漏洞是弱點，要判斷有沒有遭到入侵，還得看事件證據。"
    },
    "day2-12": {
      "id": "day2-12",
      "mode": "quiz",
      "meta": "第 2 天・第 12 題",
      "front": "遇到平台本身無法立即啟用 MFA，先用受管理的存取閘道強制 MFA。閘道措施屬於哪類用途？",
      "options": [
        "資料分類",
        "補償性控制",
        "風險盤點",
        "業務衝擊分析"
      ],
      "answer": "B",
      "term": "補償性控制",
      "explanation": "平台暫時不能加多因素驗證，先在使用者進入平台前的閘道執行驗證，補上缺的那道檢查。"
    },
    "day2-13": {
      "id": "day2-13",
      "mode": "quiz",
      "meta": "第 2 天・第 13 題",
      "front": "一套監控系統只告警，不自動阻擋。就主要作用而言屬於何種控制？",
      "options": [
        "預防性",
        "偵測性",
        "矯正性",
        "復原性"
      ],
      "answer": "B",
      "term": "偵測性控制",
      "explanation": "監控看到異常才告警，主要在發現問題。是否有預防作用，要看它有沒有採取阻止行為的措施。"
    },
    "day2-14": {
      "id": "day2-14",
      "mode": "quiz",
      "meta": "第 2 天・第 14 題",
      "front": "執行備份還原，使部分遭刪除資料恢復。就主要作用而言屬於何種控制？",
      "options": [
        "復原性",
        "預防性",
        "嚇阻性",
        "偵測性"
      ],
      "answer": "A",
      "term": "復原性控制",
      "explanation": "資料已被刪除，這時靠備份將它恢復，因此主要作用是復原。"
    },
    "day2-15": {
      "id": "day2-15",
      "mode": "quiz",
      "meta": "第 2 天・第 15 題",
      "front": "資料發布前只移除姓名，仍保留完整生日、郵遞區號及職業。主要需注意什麼？",
      "options": [
        "資料合併後可能重新識別個人",
        "雜湊演算法可能碰撞",
        "欄位長度必須相同",
        "無法再進行統計"
      ],
      "answer": "A",
      "term": "重新識別",
      "explanation": "生日、郵遞區號和職業分開看可能很普通，放在一起再和其他資料比對，可能找出特定的人。"
    },
    "day2-16": {
      "id": "day2-16",
      "mode": "quiz",
      "meta": "第 2 天・第 16 題",
      "front": "測試環境與正式環境共用管理憑證。有什麼主要風險？",
      "options": [
        "正式環境會失去所有備份",
        "測試環境無法檢查資料完整性",
        "共用憑證會造成時鐘不同步",
        "測試環境的憑證外洩會波及正式環境"
      ],
      "answer": "D",
      "term": "共用管理憑證",
      "explanation": "若兩個環境接受同一組管理憑證，測試環境洩漏的憑證也可能被用來登入正式環境。"
    },
    "day2-17": {
      "id": "day2-17",
      "mode": "quiz",
      "meta": "第 2 天・第 17 題",
      "front": "若希望兩人共同核准才能匯出大量客戶資料，這是哪個原則的應用？",
      "options": [
        "資料最小化",
        "雙人控制",
        "網路備援",
        "自動修補"
      ],
      "answer": "B",
      "term": "雙人控制",
      "explanation": "同一筆敏感操作必須兩人共同核准。職務分離則常考把建檔和核准等不同工作分給不同人。"
    },
    "day2-18": {
      "id": "day2-18",
      "mode": "quiz",
      "meta": "第 2 天・第 18 題",
      "front": "為降低長期憑證外洩後，過去錄下的加密連線可被解密的風險，應著重哪種特性？",
      "options": [
        "資料壓縮",
        "流量整形",
        "憑證釘選",
        "前向保密"
      ],
      "answer": "D",
      "term": "前向保密",
      "explanation": "長期私密金鑰日後外洩時，只有這把長期金鑰仍不足以解密先前錄下且具前向保密的連線。"
    },
    "day2-19": {
      "id": "day2-19",
      "mode": "quiz",
      "meta": "第 2 天・第 19 題",
      "front": "已加密的筆電在使用者登入並解鎖後遭人操作。磁碟加密之外，哪項控制最能處理短暫離席的情境？",
      "options": [
        "設定短時間閒置後自動鎖定",
        "增加磁碟容量",
        "延長密碼長度並維持解鎖",
        "將電池切到省電模式"
      ],
      "answer": "A",
      "term": "自動鎖定",
      "explanation": "筆電已解鎖，別人可以直接操作目前的工作階段。閒置後自動鎖定，能縮短離席時的暴露時間。"
    },
    "day2-20": {
      "id": "day2-20",
      "mode": "quiz",
      "meta": "第 2 天・第 20 題",
      "front": "組織有兩台伺服器提供備援，但都依賴同一台未備援的交換器。主要仍存在什麼問題？",
      "options": [
        "雜湊碰撞",
        "祕密分享",
        "單點故障",
        "設備身分衝突"
      ],
      "answer": "C",
      "term": "單點故障",
      "explanation": "兩台伺服器都靠同一台交換器連網。交換器一壞，即使兩台伺服器都正常，服務也可能一起中斷。"
    },
    "terms-1": {
      "id": "terms-1",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "機密性",
      "back": "資料只能由有權限的人讀取。",
      "example": "薪資表被無權限的員工看到，受損的是機密性。",
      "translation": "Confidentiality"
    },
    "terms-2": {
      "id": "terms-2",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "完整性",
      "back": "資料維持正確，沒有被不當修改。",
      "example": "匯款指示的帳號被改掉，即使服務仍可用，完整性也已受損。",
      "translation": "Integrity"
    },
    "terms-3": {
      "id": "terms-3",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "可用性",
      "back": "有權使用的人在需要時能取得資料或服務。",
      "example": "機房停電時，即使備份完好，使用者當下仍無法使用服務。",
      "translation": "Availability"
    },
    "terms-4": {
      "id": "terms-4",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "身分驗證",
      "back": "確認你聲稱的身分是否屬實。",
      "example": "輸入密碼或使用指紋登入是驗證。",
      "translation": "Authentication"
    },
    "terms-5": {
      "id": "terms-5",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "授權",
      "back": "決定已識別的使用者可以做哪些動作。",
      "example": "你登入後能查看表單，但只有主管能核准。",
      "translation": "Authorization"
    },
    "terms-6": {
      "id": "terms-6",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "多因素驗證",
      "back": "用至少兩種不同類型的因素確認身分。",
      "example": "密碼是知道的資訊，實體安全金鑰是持有的物品，指紋是生物特徵。",
      "translation": "Multi-factor authentication · MFA"
    },
    "terms-7": {
      "id": "terms-7",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "最小權限",
      "back": "只給完成目前工作所需的權限。",
      "example": "負責核對報表的人只有讀取權限。",
      "translation": "Least privilege"
    },
    "terms-8": {
      "id": "terms-8",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "弱點、威脅、風險",
      "back": "弱點是防護的缺口，威脅是可能造成傷害的事件或來源，風險考量出事的可能性與影響。",
      "example": "門鎖壞了是弱點，可能闖入的人是威脅來源，失竊的可能性與損失屬於風險評估。",
      "translation": "Vulnerability · Threat · Risk"
    },
    "terms-9": {
      "id": "terms-9",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "雜湊",
      "back": "將資料算成固定長度的值，可和可信的原始值比對。",
      "example": "下載試卷後重算雜湊值，和發布者公布的值比對。",
      "translation": "Hash"
    },
    "terms-10": {
      "id": "terms-10",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "雜湊碰撞",
      "back": "不同輸入算出同一個雜湊值。",
      "example": "兩個檔案的內容不同，但算出的雜湊值一模一樣。",
      "translation": "Hash collision"
    },
    "terms-11": {
      "id": "terms-11",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "鹽值",
      "back": "和密碼一起參與雜湊運算的隨機值。",
      "example": "兩人恰好用同一組密碼，加上各自不同的鹽值後，儲存結果通常不同。",
      "translation": "Salt"
    },
    "terms-12": {
      "id": "terms-12",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "對稱式加密",
      "back": "使用同一把金鑰加密與解密。",
      "example": "你和客戶必須各自持有同一把金鑰，才能加密或讀取報價單。",
      "translation": "Symmetric encryption"
    },
    "terms-13": {
      "id": "terms-13",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "公開金鑰與私密金鑰",
      "back": "兩把金鑰互相配對。公開金鑰可交給別人，私密金鑰由持有人保管。",
      "example": "你用自己的私密金鑰簽署，客戶用你的公開金鑰驗證。",
      "translation": "Public key · Private key"
    },
    "terms-14": {
      "id": "terms-14",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "數位簽章",
      "back": "使用私密金鑰簽署，再用經確認的簽署者公開金鑰驗證來源及完整性。",
      "example": "客戶驗證簽章後，可以確認收到的報價單和簽署時的內容一致。",
      "translation": "Digital signature"
    },
    "terms-15": {
      "id": "terms-15",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "HMAC",
      "back": "雙方使用共享金鑰計算驗證碼，檢驗訊息完整性和來源。",
      "example": "知道共享金鑰的雙方都能產生驗證碼，因此第三人無法據此區分到底是哪一方產生。",
      "translation": "Hash-based message authentication code"
    },
    "terms-16": {
      "id": "terms-16",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "TLS",
      "back": "用來保護兩端通訊的協定。HTTPS 透過 TLS 保護瀏覽器和網站之間的傳輸。",
      "example": "報價單下載後另存成明文，該副本需要其他保護措施。",
      "translation": "Transport Layer Security"
    },
    "terms-17": {
      "id": "terms-17",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "明文與密文",
      "back": "明文是尚未加密或已解密的原始資料。密文是經過加密後的資料。",
      "example": "報價單金額能直接看懂時，該副本就是明文。",
      "translation": "Plaintext · Ciphertext"
    },
    "terms-18": {
      "id": "terms-18",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "Base64",
      "back": "把二進位資料轉成可用文字表示的編碼方式。",
      "example": "收到一段 Base64 文字，按公開規則解碼即可讀回原資料。",
      "translation": "Base64 encoding"
    },
    "terms-19": {
      "id": "terms-19",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "金鑰輪替",
      "back": "將正在使用的金鑰換成新金鑰。",
      "example": "一把金鑰疑似洩漏，停止用它保護新資料，再評估舊資料的影響。",
      "translation": "Key rotation"
    },
    "terms-20": {
      "id": "terms-20",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "前向保密",
      "back": "長期私密金鑰日後外洩，單靠它仍無法解密先前受保護的連線。",
      "example": "有人錄下先前的加密流量，日後取得伺服器長期私密金鑰也解不開這些連線。",
      "translation": "Forward secrecy"
    },
    "terms-21": {
      "id": "terms-21",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "職務分離",
      "back": "將流程中的敏感職務拆給不同人。",
      "example": "建檔與核准付款分屬兩個人。",
      "translation": "Separation of duties"
    },
    "terms-22": {
      "id": "terms-22",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "雙人控制",
      "back": "同一項敏感操作需要兩人共同參與或核准。",
      "example": "大量匯出客戶名單時，兩人都同意才能執行。",
      "translation": "Dual control"
    },
    "terms-23": {
      "id": "terms-23",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "補償性控制",
      "back": "當原本的防護措施無法實施時，用其他措施達到所需的保護。",
      "example": "舊平台暫時無法開啟 MFA，先在受管理的存取閘道執行 MFA。",
      "translation": "Compensating control"
    },
    "terms-24": {
      "id": "terms-24",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "預防、偵測與復原",
      "back": "預防用來阻止事件，偵測用來發現事件，復原用來恢復服務或資料。",
      "example": "門禁擋人、異常登入告警、用備份把資料救回，作用各不相同。",
      "translation": "Preventive · Detective · Recovery"
    },
    "terms-25": {
      "id": "terms-25",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "備援與單點故障",
      "back": "備援讓另一個元件可以接手。單點故障指一個元件失效就會中斷整項服務。",
      "example": "即使有兩台伺服器，共用的唯一交換器仍可能是單點故障。",
      "translation": "Redundancy · Single point of failure"
    },
    "terms-26": {
      "id": "terms-26",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "稽核日誌",
      "back": "記錄誰在何時做了什麼，方便查證。",
      "example": "查誰在上週五下午調高了某個帳號的權限。",
      "translation": "Audit log"
    },
    "terms-27": {
      "id": "terms-27",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "殘餘風險",
      "back": "實施控制措施後仍然存在的風險。",
      "example": "加了備援設備之後，整個機房仍有因大型災害停擺的可能。",
      "translation": "Residual risk"
    },
    "terms-28": {
      "id": "terms-28",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "縱深防禦",
      "back": "把防護分散在多個互補的層次。",
      "example": "登入時驗證身分，內部分段限制存取，裝置上也做監控。",
      "translation": "Defense in depth"
    },
    "terms-29": {
      "id": "terms-29",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "零信任",
      "back": "存取前按身分、裝置狀態與資源等資訊評估。",
      "example": "員工身處內網，進入薪資系統前仍要接受驗證與授權檢查。",
      "translation": "Zero trust"
    },
    "terms-30": {
      "id": "terms-30",
      "mode": "terms",
      "meta": "資安名詞・先回想意思",
      "front": "重新識別",
      "back": "用看似無法單獨識別身分的資料，重新找出特定的人。",
      "example": "就算移除了姓名，生日、職業與地區交叉比對後仍可能指向某人。",
      "translation": "Re-identification"
    },
    "english-1": {
      "id": "english-1",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "verify",
      "back": "動詞｜核實、驗證",
      "example": "Please verify the requester’s identity.",
      "translation": "請核實申請人的身分。",
      "group": "core"
    },
    "english-2": {
      "id": "english-2",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "confirm",
      "back": "動詞｜確認",
      "example": "Can you confirm the meeting time?",
      "translation": "你能確認會議時間嗎？",
      "group": "core"
    },
    "english-3": {
      "id": "english-3",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "postpone",
      "back": "動詞｜延後、延期",
      "example": "We postponed the meeting until Friday.",
      "translation": "我們把會議延到星期五。",
      "group": "core"
    },
    "english-4": {
      "id": "english-4",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "shortage",
      "back": "名詞｜短缺",
      "example": "There is a shortage of raw materials.",
      "translation": "原料短缺。",
      "group": "core"
    },
    "english-5": {
      "id": "english-5",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "comply with",
      "back": "片語｜遵守、符合",
      "example": "All staff must comply with safety regulations.",
      "translation": "所有員工都必須遵守安全規定。",
      "group": "core"
    },
    "english-6": {
      "id": "english-6",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "contradictory",
      "back": "形容詞｜互相矛盾的",
      "example": "The two reports reached contradictory conclusions.",
      "translation": "兩份報告得出了互相矛盾的結論。",
      "group": "core"
    },
    "english-7": {
      "id": "english-7",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "expire",
      "back": "動詞｜到期、失效",
      "example": "The agreement expires in June.",
      "translation": "這份協議在六月到期。",
      "group": "core"
    },
    "english-8": {
      "id": "english-8",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "determine",
      "back": "動詞｜查明、確定",
      "example": "We need to determine the cause of the outage.",
      "translation": "我們需要查明服務中斷的原因。",
      "group": "core"
    },
    "english-9": {
      "id": "english-9",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "estimate",
      "back": "名詞／動詞｜估計、估算",
      "example": "Could you provide a cost estimate?",
      "translation": "你可以提供一份成本估算嗎？",
      "group": "core"
    },
    "english-10": {
      "id": "english-10",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "suspicious",
      "back": "形容詞｜可疑的",
      "example": "Report any suspicious activity.",
      "translation": "請回報任何可疑活動。",
      "group": "core"
    },
    "english-11": {
      "id": "english-11",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "legitimate",
      "back": "形容詞｜正當的、真實可信的",
      "example": "Check whether the request is legitimate.",
      "translation": "確認這項請求是否真實可信。",
      "group": "core"
    },
    "english-12": {
      "id": "english-12",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "attachment",
      "back": "名詞｜附件",
      "example": "The email included an attachment.",
      "translation": "這封電子郵件附了一份檔案。",
      "group": "core"
    },
    "english-13": {
      "id": "english-13",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "outage",
      "back": "名詞｜服務中斷、停電",
      "example": "The outage lasted for an hour.",
      "translation": "服務中斷持續了一小時。",
      "group": "core"
    },
    "english-14": {
      "id": "english-14",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "permission",
      "back": "名詞｜許可、權限",
      "example": "You need written permission to enter.",
      "translation": "你需要書面許可才能進入。",
      "group": "core"
    },
    "english-15": {
      "id": "english-15",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "available",
      "back": "形容詞｜可取得的、可使用的、有空的",
      "example": "The booking system is available online.",
      "translation": "預約系統可在線上使用。",
      "group": "core"
    },
    "english-16": {
      "id": "english-16",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "temporary",
      "back": "形容詞｜暫時的",
      "example": "We granted temporary access.",
      "translation": "我們提供了臨時存取權限。",
      "group": "core"
    },
    "english-17": {
      "id": "english-17",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "document",
      "back": "動詞｜記錄、留下書面紀錄",
      "example": "Please document every change.",
      "translation": "請把每項變更都記錄下來。",
      "group": "core"
    },
    "english-18": {
      "id": "english-18",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "data breach",
      "back": "名詞｜資料外洩事件",
      "example": "The team responded to a data breach.",
      "translation": "團隊處理了一起資料外洩事件。",
      "group": "core"
    },
    "english-19": {
      "id": "english-19",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "recovery",
      "back": "名詞｜復原、恢復",
      "example": "The team practiced its recovery plan.",
      "translation": "團隊演練了復原計畫。",
      "group": "core"
    },
    "english-20": {
      "id": "english-20",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "apply to",
      "back": "片語｜適用於",
      "example": "The policy applies to all employees.",
      "translation": "這項政策適用於所有員工。",
      "group": "core"
    },
    "english-21": {
      "id": "english-21",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "be responsible for",
      "back": "片語｜負責",
      "example": "She is responsible for reviewing access rights.",
      "translation": "她負責審查存取權限。",
      "group": "core"
    },
    "english-22": {
      "id": "english-22",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "respond to",
      "back": "片語｜回應、處理",
      "example": "We responded to the incident immediately.",
      "translation": "我們立刻處理了該事件。",
      "group": "core"
    },
    "english-23": {
      "id": "english-23",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "fill in for",
      "back": "片語｜暫代、代班",
      "example": "Can you fill in for me tomorrow?",
      "translation": "你明天可以幫我代班嗎？",
      "group": "core"
    },
    "english-24": {
      "id": "english-24",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "reserve",
      "back": "動詞｜預約、保留",
      "example": "You can reserve a room online.",
      "translation": "你可以在線上預約房間。",
      "group": "core"
    },
    "english-25": {
      "id": "english-25",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "promptly",
      "back": "副詞｜迅速地、立即地",
      "example": "Please cancel your booking promptly.",
      "translation": "請儘快取消你的預約。",
      "group": "core"
    },
    "english-26": {
      "id": "english-26",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "in contrast",
      "back": "轉折語｜相較之下",
      "example": "The old process was slow. In contrast, the new one is fast.",
      "translation": "舊流程很慢。相較之下，新流程很快。",
      "group": "core"
    },
    "english-27": {
      "id": "english-27",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "contribute to",
      "back": "片語｜促成、助長",
      "example": "Lower demand contributed to the reduction in energy use.",
      "translation": "需求下降促成了能源使用量的減少。",
      "group": "core"
    },
    "english-28": {
      "id": "english-28",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "unless",
      "back": "連接詞｜除非",
      "example": "Attend the briefing unless you have prior approval to be absent.",
      "translation": "除非事先獲准缺席，否則請出席簡報。",
      "group": "core"
    },
    "english-29": {
      "id": "english-29",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "by Friday",
      "back": "片語｜最遲在星期五",
      "example": "Submit the report by Friday.",
      "translation": "最遲在星期五交報告。",
      "group": "core"
    },
    "english-30": {
      "id": "english-30",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "until",
      "back": "介系詞／連接詞｜直到",
      "example": "The office will remain closed until Monday.",
      "translation": "辦公室會關閉到星期一。",
      "group": "core"
    },
    "moea115-a-01": {
      "id": "moea115-a-01",
      "mode": "past",
      "meta": "115 年專業科目 A・第 1 題",
      "front": "下列何者為用於評估資通系統安全等級之主要因素？",
      "options": [
        "硬體、軟體、網路環境、加密技術",
        "資產盤點、風險評估、資安政策",
        "機密性、完整性、可用性、法律遵循性",
        "網際網路威脅、內部網路弱點、防火牆建置"
      ],
      "answer": "C"
    },
    "moea115-a-02": {
      "id": "moea115-a-02",
      "mode": "past",
      "meta": "115 年專業科目 A・第 2 題",
      "front": "在資訊安全管理系統(ISMS)中，關於資訊安全政策的制定與推動，下列敘述何者有誤？",
      "options": [
        "資訊安全政策必須由資訊部門階層核定並正式發布",
        "政策內容應隨機關營運目標及外部法規變化定期進行審查與修訂",
        "政策除傳達給資訊部門與高階主管外，基層員工也需要了解",
        "政策應包含資訊安全目標及組織對資安維護的承諾"
      ],
      "answer": "A"
    },
    "moea115-a-03": {
      "id": "moea115-a-03",
      "mode": "past",
      "meta": "115 年專業科目 A・第 3 題",
      "front": "下列何者非屬ISO/IEC 27001：2022所定4大類資安控制措施(Controls)？",
      "options": [
        "組織控制(Organizational Controls)",
        "技術控制(Technological Controls)",
        "人員控制(People Controls)",
        "網路控制(Network Controls)"
      ],
      "answer": "D"
    },
    "moea115-a-04": {
      "id": "moea115-a-04",
      "mode": "past",
      "meta": "115 年專業科目 A・第 4 題",
      "front": "駭客在公開的Wi-Fi環境中，透過架設偽冒熱點即虛假無線網路，讓受害者的流量先經過駭客的電腦，進而竊取受害者未加密的傳輸憑證，此為下列何種攻擊？",
      "options": [
        "SQL注入攻擊(SQL Injection)",
        "中間人攻擊(Man-in-the-Middle, MitM)",
        "跨網站指令碼攻擊(XSS)",
        "暴力破解攻擊(Brute Force)"
      ],
      "answer": "B"
    },
    "moea115-a-05": {
      "id": "moea115-a-05",
      "mode": "past",
      "meta": "115 年專業科目 A・第 5 題",
      "front": "下列何者為最小權限原則(Principle of Least Privilege)之主要目的？",
      "options": [
        "限制使用者僅能存取完成工作所需資源",
        "接受系統預先定義的權限",
        "依據使用者所屬部門給予統一的存取權限",
        "確保系統管理者擁有系統資源存取權限"
      ],
      "answer": "A"
    },
    "moea115-a-06": {
      "id": "moea115-a-06",
      "mode": "past",
      "meta": "115 年專業科目 A・第 6 題",
      "front": "關於雜湊函數(Hash Function)的特性，下列敘述何者有誤？",
      "options": [
        "無論輸入的資料多大，輸出的雜湊值長度都是固定的",
        "雜湊函數是雙向的，可以輕易透過雜湊值逆向還原出原始明文",
        "只要輸入資料改變一個位元，輸出的雜湊值就會大幅改變",
        "常用於驗證檔案的完整性(Integrity)"
      ],
      "answer": "B"
    },
    "moea115-a-07": {
      "id": "moea115-a-07",
      "mode": "past",
      "meta": "115 年專業科目 A・第 7 題",
      "front": "下列何者為安全系統發展生命週期(SDLC)之正確順序？",
      "options": [
        "設計、開發、測試、部署、需求、維運",
        "需求、部署、設計、開發、測試、維運",
        "設計、需求、開發、部署、測試、維運",
        "需求、設計、開發、測試、部署、維運"
      ],
      "answer": "D"
    },
    "moea115-a-08": {
      "id": "moea115-a-08",
      "mode": "past",
      "meta": "115 年專業科目 A・第 8 題",
      "front": "依據OWASP Top 10：2025版本，下列何者為開源套件安全與第三方套件的潛在風險？",
      "options": [
        "存取控制失效(Broken Access Control)",
        "安全設定錯誤(Security Misconfiguration)",
        "軟體供應鏈缺失(Software Supply Chain Failures)",
        "不安全設計(Insecure Design)"
      ],
      "answer": "C"
    },
    "moea115-a-09": {
      "id": "moea115-a-09",
      "mode": "past",
      "meta": "115 年專業科目 A・第 9 題",
      "front": "關於防範OWASP Top 10注入式攻擊(Injection)，下列何種防禦手段最為有效？",
      "options": [
        "使用參數化查詢(Parameterized Queries)",
        "定期更新作業系統",
        "在前端使用JavaScript限制特殊字元輸入",
        "使用Web應用程式防火牆(WAF)"
      ],
      "answer": "A"
    },
    "moea115-a-10": {
      "id": "moea115-a-10",
      "mode": "past",
      "meta": "115 年專業科目 A・第 10 題",
      "front": "組織在進行風險評鑑後，發現某項資訊資產所帶來的資安風險過高，且防禦成本遠超業務收益，因此決定替換該項資訊資產並變更業務流程，此為下列何種風險處理策略？",
      "options": [
        "風險規避(Risk Avoidance)",
        "風險降低(Risk Reduction / Mitigation)",
        "風險轉移(Risk Transfer / Sharing)",
        "風險接受(Risk Acceptance)"
      ],
      "answer": "AB"
    },
    "moea115-a-11": {
      "id": "moea115-a-11",
      "mode": "past",
      "meta": "115 年專業科目 A・第 11 題",
      "front": "在ISMS管理體系中，為確保資訊安全工作的持續有效性，組織必須定期召開管理審查會議 (Management Review)。關於該會議之敘述，下列何者正確？",
      "options": [
        "該會議應由資訊室主任主持即可，不需高階主管參與",
        "會議的核心目的是檢討個別技術同仁的考績與懲處",
        "審查內容應包含內部稽核結果、資安目標達成度及風險評鑑結果",
        "管理審查會議每年固定召開1次即可，期間若發生重大資安事故亦不得變更時程"
      ],
      "answer": "C"
    },
    "moea115-a-12": {
      "id": "moea115-a-12",
      "mode": "past",
      "meta": "115 年專業科目 A・第 12 題",
      "front": "下列何種技術最能有效防止公司內部網路遭到駭客橫向移動(Lateral Movement)攻擊？",
      "options": [
        "安裝第二道內部網路防火牆",
        "每日定期進行伺服器完整備份",
        "增加使用者密碼複雜度要求",
        "部署網路微分段(Micro-segmentation)與零信任架構"
      ],
      "answer": "D"
    },
    "moea115-a-13": {
      "id": "moea115-a-13",
      "mode": "past",
      "meta": "115 年專業科目 A・第 13 題",
      "front": "下列何者為企業可即時偵測並監控網路內部的異常行為，所建置資安系統用以收集防火牆、 伺服器等日誌(Logs)彙整後進行關聯性分析？",
      "options": [
        "SIEM(Security Information and Event Management)",
        "WAF(Web Application Firewall)",
        "DLP(Data Loss Prevention)",
        "VPN(Virtual Private Network)"
      ],
      "answer": "A"
    },
    "moea115-a-14": {
      "id": "moea115-a-14",
      "mode": "past",
      "meta": "115 年專業科目 A・第 14 題",
      "front": "資安工程師發現內部某台主機在凌晨1點向外部一個未知IP發出大量、固定週期且極小流量的連線。此種網路流量特徵最有可能為下列何者？",
      "options": [
        "SQL Injection探測",
        "暴力式攻擊(Brute-force Attack)",
        "定期排程下載大型作業系統更新檔",
        "惡意程式的信標行為(Beaconing / C2溝通)"
      ],
      "answer": "D"
    },
    "moea115-a-15": {
      "id": "moea115-a-15",
      "mode": "past",
      "meta": "115 年專業科目 A・第 15 題",
      "front": "關於阻斷式服務攻擊(DoS/DDoS)之敘述，下列何者正確？",
      "options": [
        "主要目的是耗盡目標系統的資源",
        "攻擊者通常使用單一來源IP",
        "利用惡意程式快速散播造成攻擊",
        "僅會造成網路流量變慢，但不會癱瘓主機"
      ],
      "answer": "A"
    },
    "moea115-a-16": {
      "id": "moea115-a-16",
      "mode": "past",
      "meta": "115 年專業科目 A・第 16 題",
      "front": "在Windows作業系統中，若要確認系統帳戶是否有異常登入，應使用下列何種工具？",
      "options": [
        "本機安全性原則(Local Security Policy)",
        "效能監視器(Performance Monitor)",
        "工作管理員(Task Manager)",
        "事件檢視器中的安全性紀錄(Event Viewer Security)"
      ],
      "answer": "D"
    },
    "moea115-a-17": {
      "id": "moea115-a-17",
      "mode": "past",
      "meta": "115 年專業科目 A・第 17 題",
      "front": "為達到實體隔離(Air Gapped)配置的系統環境，下列方式何者正確？",
      "options": [
        "人員可以使用隨身碟進行資料交換",
        "使用VPN進行遠端作業",
        "架設單向閘道器(Data Diode)",
        "開放連線雲端服務作業"
      ],
      "answer": "C"
    },
    "moea115-a-18": {
      "id": "moea115-a-18",
      "mode": "past",
      "meta": "115 年專業科目 A・第 18 題",
      "front": "關於邊緣運算(Edge Computing)所帶來的資安風險，下列何者正確？",
      "options": [
        "核心骨幹網路的頻寬容易壅塞",
        "邊緣節點缺乏實體保護容易遭受竄改與攻擊",
        "資料在雲端進行運算時易有隱私問題",
        "雲端資料中心可能會有電力不足的風險"
      ],
      "answer": "B"
    },
    "moea115-a-19": {
      "id": "moea115-a-19",
      "mode": "past",
      "meta": "115 年專業科目 A・第 19 題",
      "front": "下列何者為安裝入侵偵測系統IDS(Intrusion Detection System)的主要原因？",
      "options": [
        "取代現有防火牆",
        "了解員工上網習慣",
        "統計網路流量使用率",
        "監控網路異常活動"
      ],
      "answer": "D"
    },
    "moea115-a-20": {
      "id": "moea115-a-20",
      "mode": "past",
      "meta": "115 年專業科目 A・第 20 題",
      "front": "為了防止駭客在入侵後刪除日誌軌跡，下列何者是最佳做法？",
      "options": [
        "將日誌即時備份到遠端的日誌伺服器",
        "對日誌資料夾進行嚴格的存取權限控管",
        "將日誌保留期限設定為1天",
        "日誌檔案屬性改為隱藏與唯讀(Read-Only)"
      ],
      "answer": "A"
    },
    "moea115-a-21": {
      "id": "moea115-a-21",
      "mode": "past",
      "meta": "115 年專業科目 A・第 21 題",
      "front": "某企業要求員工登入VPN時必須輸入密碼並使用手機OTP驗證碼，是基於下列何種因素？",
      "options": [
        "持有因素(Something You Have)",
        "知識因素(Something You Know)",
        "生物特徵因素(Something You Are)",
        "行為因素(Something You Do)"
      ],
      "answer": "AB"
    },
    "moea115-a-22": {
      "id": "moea115-a-22",
      "mode": "past",
      "meta": "115 年專業科目 A・第 22 題",
      "front": "關於MITRE ATT&CK中的憑證存取(Credential Access)戰術，下列敘述何者正確？",
      "options": [
        "透過後門程式維持長期控制",
        "利用作業系統傾印記憶體來取得密碼雜湊",
        "透過網路芳鄰刺探資料庫主機權限",
        "讀取系統日誌(Event Logs)取得明文密碼"
      ],
      "answer": "B"
    },
    "moea115-a-23": {
      "id": "moea115-a-23",
      "mode": "past",
      "meta": "115 年專業科目 A・第 23 題",
      "front": "下列何者為進行資通安全風險評鑑(Risk Assessment)之風險值計算方式？",
      "options": [
        "系統建置成本×使用人數",
        "漏洞數量×防火牆規則數",
        "可能性(Likelihood)×衝擊程度(Impact)",
        "備份頻率(RPO)×回復時間(RTO)"
      ],
      "answer": "C"
    },
    "moea115-a-24": {
      "id": "moea115-a-24",
      "mode": "past",
      "meta": "115 年專業科目 A・第 24 題",
      "front": "下列何者為現今資安管理所強調組織在網路攻擊中能承受、適應並快速恢復的能力？",
      "options": [
        "資通安全防禦力(Cyber Defense)",
        "零信任防禦力(Zero-trust Defense)",
        "備援能力(Redundancy)",
        "網路韌性(Cyber Resilience)"
      ],
      "answer": "D"
    },
    "moea115-a-25": {
      "id": "moea115-a-25",
      "mode": "past",
      "meta": "115 年專業科目 A・第 25 題",
      "front": "某企業的供應鏈廠商遭受駭客入侵，導致該企業的資料外洩。下列何者為其降低供應鏈風險之最佳手段？",
      "options": [
        "選擇報價最便宜的供應商",
        "定期對供應商進行資安稽核",
        "限制與供應商的資料交換時間",
        "允許供應商員工遠端登入作業"
      ],
      "answer": "B"
    },
    "moea115-a-26": {
      "id": "moea115-a-26",
      "mode": "past",
      "meta": "115 年專業科目 A・第 26 題",
      "front": "某公務機關官網遭勒索軟體攻擊，導致官網無法對外服務。下列何者為此機關知悉資通安全事件後，向主管機關通報之最遲時限？",
      "options": [
        "1小時內",
        "2小時內",
        "4小時內",
        "24小時內"
      ],
      "answer": "A"
    },
    "moea115-a-27": {
      "id": "moea115-a-27",
      "mode": "past",
      "meta": "115 年專業科目 A・第 27 題",
      "front": "風險分析所使用的方法，除了定量法(Quantitative)之外，還可採用下列何種方法？",
      "options": [
        "類比法",
        "定性法",
        "平均法",
        "參數法"
      ],
      "answer": "B"
    },
    "moea115-a-28": {
      "id": "moea115-a-28",
      "mode": "past",
      "meta": "115 年專業科目 A・第 28 題",
      "front": "有關資通安全管理法施行細則，受託業務包含客製化資通系統開發，委託金額達新臺幣多少元以上者，委託機關應自行或另行委託第三方進行安全性檢測？",
      "options": [
        "150萬元",
        "500萬元",
        "800萬元",
        "1,000萬元"
      ],
      "answer": "D"
    },
    "moea115-a-29": {
      "id": "moea115-a-29",
      "mode": "past",
      "meta": "115 年專業科目 A・第 29 題",
      "front": "某公務機關經上級核定為資通安全責任等級C級，依據資通安全管理法，下列敘述何者正確？",
      "options": [
        "業務持續運作演練每年辦理2次",
        "業務涉及區域性民眾服務資通系統之維運",
        "機關僅自行維運資通系統",
        "機關無資通系統"
      ],
      "answer": "C"
    },
    "moea115-a-30": {
      "id": "moea115-a-30",
      "mode": "past",
      "meta": "115 年專業科目 A・第 30 題",
      "front": "某公務機關資通系統發生資通安全事件，導致該系統可能造成未經授權之資訊揭露，致機關之營運、資產或信譽等方面產生嚴重影響，此防護需求為下列何種等級？",
      "options": [
        "低",
        "普",
        "中",
        "高"
      ],
      "answer": "C"
    },
    "moea115-a-31": {
      "id": "moea115-a-31",
      "mode": "past",
      "meta": "115 年專業科目 A・第 31 題",
      "front": "某公務機關導入ISO/IEC 27001：2022資訊安全管理系統(ISMS)，下列何者為資料遮蔽控制措施中以別名取代識別用資訊之遮蔽技術？",
      "options": [
        "資料替換",
        "匿名化",
        "擬匿名化",
        "資料擾亂"
      ],
      "answer": "C"
    },
    "moea115-a-32": {
      "id": "moea115-a-32",
      "mode": "past",
      "meta": "115 年專業科目 A・第 32 題",
      "front": "某公務機關收到主管機關要求，必須每年進行網路資安健檢，下列何者非屬其健檢項目？",
      "options": [
        "遠端網路弱點掃描",
        "到場網路安全備援服務",
        "到場網頁應用程式弱點掃描",
        "遠端滲透測試"
      ],
      "answer": "B"
    },
    "moea115-a-33": {
      "id": "moea115-a-33",
      "mode": "past",
      "meta": "115 年專業科目 A・第 33 題",
      "front": "關於資訊資產分級之目的，下列敘述何者正確？",
      "options": [
        "確保組織之相關安全責任",
        "限制對資訊之存取",
        "確保系統運作之完整性",
        "確保資產依組織之重要性，受到適切等級的保護"
      ],
      "answer": "D"
    },
    "moea115-a-34": {
      "id": "moea115-a-34",
      "mode": "past",
      "meta": "115 年專業科目 A・第 34 題",
      "front": "下列何者與保護個人資訊隱私有關？",
      "options": [
        "個人資料保護法",
        "專利法",
        "商標法",
        "著作權法"
      ],
      "answer": "A"
    },
    "moea115-a-35": {
      "id": "moea115-a-35",
      "mode": "past",
      "meta": "115 年專業科目 A・第 35 題",
      "front": "某公務機關的核心系統遭到勒索軟體加密，機關必須在4小時內將系統回復至前一天18：00 的檔案狀態。前述「4小時」與「前一天18：00」分別屬於營運持續管理中的何種指標？",
      "options": [
        "RTO；RPO",
        "RPO；RTO",
        "MTPD；RTO",
        "RTO；MTBF"
      ],
      "answer": "A"
    },
    "moea115-a-36": {
      "id": "moea115-a-36",
      "mode": "past",
      "meta": "115 年專業科目 A・第 36 題",
      "front": "為加強我國公民營單位資通安全並落實資通安全管理法，其主管機關為何？",
      "options": [
        "內政部",
        "經濟部",
        "數位發展部",
        "國防部"
      ],
      "answer": "C"
    },
    "moea115-a-37": {
      "id": "moea115-a-37",
      "mode": "past",
      "meta": "115 年專業科目 A・第 37 題",
      "front": "某公務機關經上級核定為資通安全責任等級B級，依據資通安全管理法，下列敘述何者正確？",
      "options": [
        "業務持續運作演練每年辦理2次",
        "業務涉及公務機關捐助、資助或研發之國家核心科技資訊之安全維護及管理",
        "內部資安稽核每年辦理2次",
        "業務涉及全國性民眾服務資通系統之維運"
      ],
      "answer": "B"
    },
    "moea115-a-38": {
      "id": "moea115-a-38",
      "mode": "past",
      "meta": "115 年專業科目 A・第 38 題",
      "front": "ISO/IEC 27000 包含一系列的標準，其ISMS實施指引屬於下列何種標準？",
      "options": [
        "ISO/IEC 27001",
        "ISO/IEC 27002",
        "ISO/IEC 27003",
        "ISO/IEC 27004"
      ],
      "answer": "C"
    },
    "moea115-a-39": {
      "id": "moea115-a-39",
      "mode": "past",
      "meta": "115 年專業科目 A・第 39 題",
      "front": "有關各資通安全責任等級之資通系統防護基準，其營運持續計畫系統備份應辦事項，下列何者有誤？",
      "options": [
        "定期測試備份資料驗證可靠性",
        "由第三方提供恢復資訊服務",
        "訂定系統可容忍資料損失時間",
        "執行系統原碼與資料備份"
      ],
      "answer": "B"
    },
    "moea115-a-40": {
      "id": "moea115-a-40",
      "mode": "past",
      "meta": "115 年專業科目 A・第 40 題",
      "front": "依經濟部能源及水資源領域工業控制系統資安防護基準，資安事件日誌記錄時間、週期等資料，其最低保留時限為何？",
      "options": [
        "1個月",
        "3個月",
        "半年",
        "1年"
      ],
      "answer": "C"
    },
    "moea115-a-41": {
      "id": "moea115-a-41",
      "mode": "past",
      "meta": "115 年專業科目 A・第 41 題",
      "front": "某公務機關經上級核定為資通安全責任等級A級，依據資通安全管理法，下列敘述何者正確？",
      "options": [
        "業務涉及全國性民眾服務資通系統之維運",
        "業務涉及公務機關捐助、資助或研發之國家核心科技資訊之安全維護及管理",
        "業務涉及區域性民眾服務資通系統之維運",
        "機關無資通系統"
      ],
      "answer": "A"
    },
    "moea115-a-42": {
      "id": "moea115-a-42",
      "mode": "past",
      "meta": "115 年專業科目 A・第 42 題",
      "front": "下列何者為資訊安全管理制度(ISMS)的核心作業？",
      "options": [
        "員工個資保護及實體安全",
        "持績營運作業",
        "風險管理",
        "系統開發維護零錯誤"
      ],
      "answer": "C"
    },
    "moea115-a-43": {
      "id": "moea115-a-43",
      "mode": "past",
      "meta": "115 年專業科目 A・第 43 題",
      "front": "下列何者為異地備援之主要目的？",
      "options": [
        "改善系統備份作業流程",
        "降低資料傳輸延遲",
        "避免單一地理環境災難影響",
        "提高系統即時效能"
      ],
      "answer": "C"
    },
    "moea115-a-44": {
      "id": "moea115-a-44",
      "mode": "past",
      "meta": "115 年專業科目 A・第 44 題",
      "front": "下列何種標準是針對雲端服務個人隱私資料之保護？",
      "options": [
        "ISO/IEC 27001",
        "ISO/IEC 27002",
        "ISO/IEC 27017",
        "ISO/IEC 27018"
      ],
      "answer": "D"
    },
    "moea115-a-45": {
      "id": "moea115-a-45",
      "mode": "past",
      "meta": "115 年專業科目 A・第 45 題",
      "front": "個人資料保護規範一般資料保護規則(GDPR)，發生個人資料外洩事件，資料控制者通知主管機關之時限為何？",
      "options": [
        "24小時內",
        "36小時內",
        "48小時內",
        "72小時內"
      ],
      "answer": "D"
    },
    "moea115-a-46": {
      "id": "moea115-a-46",
      "mode": "past",
      "meta": "115 年專業科目 A・第 46 題",
      "front": "公務機關對所屬資通安全專職人員進行適任性查核，經查核認定有不適任情事時，該機關應採取下列何種處置？",
      "options": [
        "立即送交主管機關進行懲處",
        "立即終止其專職人員資格，並禁止其辦理任何資通安全業務",
        "應予解職或調離職務",
        "不得辦理涉及國家機密、軍事機密及國防秘密之資通安全業務"
      ],
      "answer": "D"
    },
    "moea115-a-47": {
      "id": "moea115-a-47",
      "mode": "past",
      "meta": "115 年專業科目 A・第 47 題",
      "front": "某特定非公務機關經上級核定為資通安全責任等級A級，此機關針對全部核心資通系統，弱點掃描辦理頻率為何？",
      "options": [
        "每年辦理2次",
        "每年辦理1次",
        "每2年辦理1次",
        "每3年辦理1次"
      ],
      "answer": "A"
    },
    "moea115-a-48": {
      "id": "moea115-a-48",
      "mode": "past",
      "meta": "115 年專業科目 A・第 48 題",
      "front": "下列何者非屬特種個資？",
      "options": [
        "病歷",
        "指紋",
        "健康檢查",
        "基因"
      ],
      "answer": "B"
    },
    "moea115-a-49": {
      "id": "moea115-a-49",
      "mode": "past",
      "meta": "115 年專業科目 A・第 49 題",
      "front": "某公務機關其核心資通系統發生第一級資通安全事件時，此機關應於幾小時內完成損害控制或復原作業？",
      "options": [
        "1小時",
        "8小時",
        "36小時",
        "72小時"
      ],
      "answer": "D"
    },
    "moea115-a-50": {
      "id": "moea115-a-50",
      "mode": "past",
      "meta": "115 年專業科目 A・第 50 題",
      "front": "主管機關對所屬機構執行之稽核，稱為下列何者？",
      "options": [
        "第一方稽核",
        "第二方稽核",
        "第三方稽核",
        "聯合稽核"
      ],
      "answer": "B"
    },
    "english-dec22-1": {
      "id": "english-dec22-1",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 1 題",
      "front": "ensure",
      "back": "動詞｜確保",
      "example": "Please ensure that the door is locked.",
      "translation": "請確保門已上鎖。",
      "group": "exam"
    },
    "english-dec22-2": {
      "id": "english-dec22-2",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 1 題",
      "front": "assume",
      "back": "動詞｜假設、以為",
      "example": "Do not assume that the office is open on Sundays.",
      "translation": "別以為辦公室星期日有開。",
      "group": "exam"
    },
    "english-dec22-3": {
      "id": "english-dec22-3",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 2 題",
      "front": "resume",
      "back": "動詞｜恢復、繼續",
      "example": "The bus service will resume at noon.",
      "translation": "公車服務將於中午恢復。",
      "group": "exam"
    },
    "english-dec22-4": {
      "id": "english-dec22-4",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 3 題",
      "front": "loyal to",
      "back": "片語｜忠於、對……忠誠",
      "example": "Many customers are loyal to the small bakery.",
      "translation": "許多顧客對那家小麵包店很忠誠。",
      "group": "exam"
    },
    "english-dec22-5": {
      "id": "english-dec22-5",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 3 題",
      "front": "eligible for",
      "back": "片語｜符合……的資格",
      "example": "New residents are eligible for a library card.",
      "translation": "新住戶符合申辦借書證的資格。",
      "group": "exam"
    },
    "english-dec22-6": {
      "id": "english-dec22-6",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 4 題",
      "front": "straightforward",
      "back": "形容詞｜簡單明瞭的",
      "example": "The instructions are straightforward.",
      "translation": "這些說明簡單明瞭。",
      "group": "exam"
    },
    "english-dec22-7": {
      "id": "english-dec22-7",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 4 題",
      "front": "tentative",
      "back": "形容詞｜暫定的",
      "example": "We have a tentative date for the workshop.",
      "translation": "我們有一個暫定的工作坊日期。",
      "group": "exam"
    },
    "english-dec22-8": {
      "id": "english-dec22-8",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 6 題",
      "front": "compromise",
      "back": "名詞｜折衷、妥協",
      "example": "Both sides accepted a compromise.",
      "translation": "雙方接受了一個折衷方案。",
      "group": "exam"
    },
    "english-dec22-9": {
      "id": "english-dec22-9",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 9 題",
      "front": "clause",
      "back": "名詞｜條款",
      "example": "Please read the cancellation clause before signing.",
      "translation": "簽名前請先閱讀取消條款。",
      "group": "exam"
    },
    "english-dec22-10": {
      "id": "english-dec22-10",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 17 題",
      "front": "infer",
      "back": "動詞｜推論",
      "example": "What can we infer from the survey results?",
      "translation": "我們能從調查結果推論出什麼？",
      "group": "exam"
    },
    "english-more-1": {
      "id": "english-more-1",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "allocate",
      "back": "動詞｜分配、撥出",
      "example": "We allocated two hours for training.",
      "translation": "我們撥出兩個小時進行訓練。",
      "group": "core"
    },
    "english-more-2": {
      "id": "english-more-2",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 2 題詞彙",
      "front": "approve",
      "back": "動詞｜批准、核准",
      "example": "The manager approved the travel request.",
      "translation": "主管核准了出差申請。",
      "group": "exam"
    },
    "english-more-3": {
      "id": "english-more-3",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 2 題詞彙",
      "front": "conduct",
      "back": "動詞｜進行、執行",
      "example": "The team will conduct a survey next week.",
      "translation": "團隊下週會進行調查。",
      "group": "exam"
    },
    "english-more-4": {
      "id": "english-more-4",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 19 題詞彙",
      "front": "address",
      "back": "動詞｜處理、應對",
      "example": "The new policy addresses a common problem.",
      "translation": "新政策處理了一個常見問題。",
      "group": "exam"
    },
    "english-more-5": {
      "id": "english-more-5",
      "mode": "english",
      "meta": "12/21 每日題｜英文第 1 題詞彙",
      "front": "request",
      "back": "名詞｜請求、申請",
      "example": "Please submit your request by Thursday.",
      "translation": "請在星期四前提出申請。",
      "group": "exam"
    },
    "english-more-6": {
      "id": "english-more-6",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "requirement",
      "back": "名詞｜要求、必要條件",
      "example": "A valid ID is a requirement for entry.",
      "translation": "入場須出示有效的身分證件。",
      "group": "core"
    },
    "english-more-7": {
      "id": "english-more-7",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "procedure",
      "back": "名詞｜程序、作業流程",
      "example": "Follow the procedure for returning equipment.",
      "translation": "請依照程序歸還設備。",
      "group": "core"
    },
    "english-more-8": {
      "id": "english-more-8",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "purpose",
      "back": "名詞｜目的",
      "example": "What is the purpose of this meeting?",
      "translation": "這場會議的目的是什麼？",
      "group": "core"
    },
    "english-more-9": {
      "id": "english-more-9",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "submit",
      "back": "動詞｜提交、繳交",
      "example": "Please submit the form online.",
      "translation": "請在線上提交表單。",
      "group": "core"
    },
    "english-more-10": {
      "id": "english-more-10",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "obtain",
      "back": "動詞｜取得",
      "example": "You must obtain approval before buying the equipment.",
      "translation": "購買設備前須先取得核准。",
      "group": "core"
    },
    "english-more-11": {
      "id": "english-more-11",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 18 題詞彙",
      "front": "retain",
      "back": "動詞｜保留",
      "example": "Please retain a copy of your receipt.",
      "translation": "請保留一份收據副本。",
      "group": "exam"
    },
    "english-more-12": {
      "id": "english-more-12",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 16 題詞彙",
      "front": "replace",
      "back": "動詞｜更換、取代",
      "example": "The school will replace the broken projector.",
      "translation": "學校會更換故障的投影機。",
      "group": "exam"
    },
    "english-more-13": {
      "id": "english-more-13",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "maintain",
      "back": "動詞｜維持、保養",
      "example": "The staff maintain the equipment every month.",
      "translation": "工作人員每月保養設備。",
      "group": "core"
    },
    "english-more-14": {
      "id": "english-more-14",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 13 題詞彙",
      "front": "reliable",
      "back": "形容詞｜可靠的",
      "example": "We need a reliable way to contact all volunteers.",
      "translation": "我們需要可靠的方法聯絡所有志工。",
      "group": "exam"
    },
    "english-more-15": {
      "id": "english-more-15",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "sufficient",
      "back": "形容詞｜足夠的",
      "example": "There is sufficient space for twenty people.",
      "translation": "這裡有足夠的空間容納二十人。",
      "group": "core"
    },
    "english-more-16": {
      "id": "english-more-16",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "mandatory",
      "back": "形容詞｜強制的、必須的",
      "example": "Safety training is mandatory for new staff.",
      "translation": "新進人員必須接受安全訓練。",
      "group": "core"
    },
    "english-more-17": {
      "id": "english-more-17",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "optional",
      "back": "形容詞｜可選的、非必修的",
      "example": "The afternoon tour is optional.",
      "translation": "下午的導覽可自由參加。",
      "group": "core"
    },
    "english-more-18": {
      "id": "english-more-18",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "urgent",
      "back": "形容詞｜緊急的、急迫的",
      "example": "Please call the office if the matter is urgent.",
      "translation": "事情若很緊急，請打電話到辦公室。",
      "group": "core"
    },
    "english-more-19": {
      "id": "english-more-19",
      "mode": "english",
      "meta": "12/21 每日題｜英文第 3 題詞彙",
      "front": "issue",
      "back": "名詞｜問題、議題",
      "example": "The committee discussed the issue yesterday.",
      "translation": "委員會昨天討論了這個議題。",
      "group": "exam"
    },
    "english-more-20": {
      "id": "english-more-20",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "notify",
      "back": "動詞｜通知",
      "example": "We will notify you when the room is ready.",
      "translation": "房間準備好後，我們會通知你。",
      "group": "core"
    },
    "english-more-21": {
      "id": "english-more-21",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "remind",
      "back": "動詞｜提醒",
      "example": "Please remind me to bring my badge.",
      "translation": "請提醒我帶識別證。",
      "group": "core"
    },
    "english-more-22": {
      "id": "english-more-22",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "reminder",
      "back": "名詞｜提醒訊息",
      "example": "I received a reminder about my appointment.",
      "translation": "我收到一則預約提醒。",
      "group": "core"
    },
    "english-more-23": {
      "id": "english-more-23",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 18 題詞彙",
      "front": "appointment",
      "back": "名詞｜預約、約定的會面",
      "example": "She made an appointment for Friday morning.",
      "translation": "她預約了星期五上午。",
      "group": "exam"
    },
    "english-more-24": {
      "id": "english-more-24",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 19 題詞彙",
      "front": "delay",
      "back": "名詞｜延誤、耽擱",
      "example": "A train delay made us miss the meeting.",
      "translation": "火車誤點讓我們錯過了會議。",
      "group": "exam"
    },
    "english-more-25": {
      "id": "english-more-25",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "cancel",
      "back": "動詞｜取消",
      "example": "They canceled the outdoor event because of heavy rain.",
      "translation": "他們因大雨取消了戶外活動。",
      "group": "core"
    },
    "english-more-26": {
      "id": "english-more-26",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "reimburse",
      "back": "動詞｜報銷、償還代墊費用",
      "example": "The company will reimburse you for the train fare.",
      "translation": "公司會報銷你的火車票費用。",
      "group": "core"
    },
    "english-more-27": {
      "id": "english-more-27",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 3 題詞彙",
      "front": "supplier",
      "back": "名詞｜供應商",
      "example": "The supplier delivered the parts on time.",
      "translation": "供應商準時送達零件。",
      "group": "exam"
    },
    "english-more-28": {
      "id": "english-more-28",
      "mode": "english",
      "meta": "12/21 每日題｜英文第 16 題詞彙",
      "front": "purchase",
      "back": "動詞｜購買",
      "example": "You can purchase tickets at the entrance.",
      "translation": "你可以在入口購票。",
      "group": "exam"
    },
    "english-more-29": {
      "id": "english-more-29",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 9 題詞彙",
      "front": "fee",
      "back": "名詞｜費用",
      "example": "There is a small fee for replacing a lost card.",
      "translation": "補辦遺失的卡片需付一筆小額費用。",
      "group": "exam"
    },
    "english-more-30": {
      "id": "english-more-30",
      "mode": "english",
      "meta": "12/21 每日題｜英文第 1 題詞彙",
      "front": "receipt",
      "back": "名詞｜收據",
      "example": "Keep the receipt in case you need a refund.",
      "translation": "請保留收據，以備需要退款。",
      "group": "exam"
    },
    "english-more-31": {
      "id": "english-more-31",
      "mode": "english",
      "meta": "12/21 每日題｜英文第 3 題詞彙",
      "front": "refund",
      "back": "名詞｜退款",
      "example": "The store offered a full refund.",
      "translation": "商店同意全額退款。",
      "group": "exam"
    },
    "english-more-32": {
      "id": "english-more-32",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "decline",
      "back": "動詞｜婉拒",
      "example": "She declined the invitation because of a prior appointment.",
      "translation": "她因已有約而婉拒邀請。",
      "group": "core"
    },
    "english-more-33": {
      "id": "english-more-33",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "increase",
      "back": "動詞｜增加",
      "example": "The library plans to increase the number of seats.",
      "translation": "圖書館計畫增加座位數。",
      "group": "core"
    },
    "english-more-34": {
      "id": "english-more-34",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 16 題詞彙",
      "front": "reduce",
      "back": "動詞｜減少、降低",
      "example": "The new form may reduce waiting time.",
      "translation": "新表單可能會縮短等候時間。",
      "group": "exam"
    },
    "english-more-35": {
      "id": "english-more-35",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "improve",
      "back": "動詞｜改善、提升",
      "example": "The team changed the signs to improve access.",
      "translation": "團隊更換指標，讓民眾更容易找到入口。",
      "group": "core"
    },
    "english-more-36": {
      "id": "english-more-36",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "provide",
      "back": "動詞｜提供",
      "example": "The center provides free Wi-Fi for visitors.",
      "translation": "中心提供免費 Wi-Fi 給訪客使用。",
      "group": "core"
    },
    "english-more-37": {
      "id": "english-more-37",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "avoid",
      "back": "動詞｜避免",
      "example": "Leave early to avoid the evening traffic.",
      "translation": "早點出門以避開傍晚車潮。",
      "group": "core"
    },
    "english-more-38": {
      "id": "english-more-38",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "consider",
      "back": "動詞｜考慮",
      "example": "We are considering a different route.",
      "translation": "我們正在考慮另一條路線。",
      "group": "core"
    },
    "english-more-39": {
      "id": "english-more-39",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "recommend",
      "back": "動詞｜推薦、建議",
      "example": "I recommend booking a seat in advance.",
      "translation": "我建議事先預訂座位。",
      "group": "core"
    },
    "english-more-40": {
      "id": "english-more-40",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "encourage",
      "back": "動詞｜鼓勵",
      "example": "The library encourages visitors to return books on time.",
      "translation": "圖書館鼓勵讀者準時還書。",
      "group": "core"
    },
    "english-more-41": {
      "id": "english-more-41",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "prevent",
      "back": "動詞｜防止、預防",
      "example": "Regular inspections help prevent equipment failures.",
      "translation": "定期檢查有助於防止設備故障。",
      "group": "core"
    },
    "english-more-42": {
      "id": "english-more-42",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "affect",
      "back": "動詞｜影響",
      "example": "The repair work may affect bus service.",
      "translation": "維修工程可能影響公車服務。",
      "group": "core"
    },
    "english-more-43": {
      "id": "english-more-43",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "benefit",
      "back": "名詞｜好處、益處",
      "example": "A shorter application form has a clear benefit.",
      "translation": "縮短申請表有個明顯的好處。",
      "group": "core"
    },
    "english-more-44": {
      "id": "english-more-44",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 19 題詞彙",
      "front": "access",
      "back": "名詞｜使用或進入的權限",
      "example": "Only staff have access to this room.",
      "translation": "只有工作人員能進入這個房間。",
      "group": "exam"
    },
    "english-more-45": {
      "id": "english-more-45",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 16 題詞彙",
      "front": "attendance",
      "back": "名詞｜出席情況、出席人數",
      "example": "Attendance was higher than expected.",
      "translation": "出席人數比預期多。",
      "group": "exam"
    },
    "english-more-46": {
      "id": "english-more-46",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "facility",
      "back": "名詞｜設施、場所",
      "example": "The new sports facility opens in May.",
      "translation": "新的運動設施將在五月開放。",
      "group": "core"
    },
    "english-more-47": {
      "id": "english-more-47",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 20 題詞彙",
      "front": "survey",
      "back": "名詞｜調查",
      "example": "The survey asked residents about bus service.",
      "translation": "這項調查詢問居民對公車服務的看法。",
      "group": "exam"
    },
    "english-more-48": {
      "id": "english-more-48",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "evidence",
      "back": "名詞｜證據",
      "example": "There is little evidence that the change reduced costs.",
      "translation": "目前幾乎沒有證據顯示這項變動降低了成本。",
      "group": "core"
    },
    "english-more-49": {
      "id": "english-more-49",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "although",
      "back": "連接詞｜雖然、儘管",
      "example": "Although the room was small, everyone found a seat.",
      "translation": "雖然房間很小，大家都坐得下。",
      "group": "core"
    },
    "english-more-50": {
      "id": "english-more-50",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 12 題詞彙",
      "front": "however",
      "back": "副詞｜然而、不過",
      "example": "The plan is simple. However, it may be costly.",
      "translation": "計畫很簡單，不過成本可能很高。",
      "group": "exam"
    },
    "english-more-51": {
      "id": "english-more-51",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 12 題詞彙",
      "front": "therefore",
      "back": "副詞｜因此",
      "example": "It was raining. Therefore, the tour moved indoors.",
      "translation": "當時下雨，因此導覽移到室內。",
      "group": "exam"
    },
    "english-more-52": {
      "id": "english-more-52",
      "mode": "english",
      "meta": "12/21 每日題｜英文第 14 題詞彙",
      "front": "instead",
      "back": "副詞｜改為、替代地",
      "example": "The office was closed, so we called instead.",
      "translation": "辦公室沒有開，我們便改打電話。",
      "group": "exam"
    },
    "english-more-53": {
      "id": "english-more-53",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "according to",
      "back": "片語｜根據、依照",
      "example": "According to the notice, the museum closes at five.",
      "translation": "根據公告，博物館五點關門。",
      "group": "core"
    },
    "english-more-54": {
      "id": "english-more-54",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "due to",
      "back": "片語｜由於、因為",
      "example": "The flight was late due to bad weather.",
      "translation": "航班因天候不佳而延誤。",
      "group": "core"
    },
    "english-more-55": {
      "id": "english-more-55",
      "mode": "english",
      "meta": "12/22 每日題｜英文第 19 題詞彙",
      "front": "in advance",
      "back": "片語｜事先、提前",
      "example": "Please book your seat in advance.",
      "translation": "請事先預訂座位。",
      "group": "exam"
    },
    "english-more-56": {
      "id": "english-more-56",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "take part in",
      "back": "片語｜參加、參與",
      "example": "Twenty volunteers took part in the event.",
      "translation": "有二十位志工參與這場活動。",
      "group": "core"
    },
    "english-more-57": {
      "id": "english-more-57",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "be in charge of",
      "back": "片語｜負責管理、主管",
      "example": "Leo is in charge of the registration desk.",
      "translation": "Leo 負責報到櫃台。",
      "group": "core"
    },
    "english-more-58": {
      "id": "english-more-58",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "be subject to",
      "back": "片語｜可能受……影響、須遵守",
      "example": "Bus schedules are subject to change.",
      "translation": "公車時刻可能會變動。",
      "group": "core"
    },
    "english-more-59": {
      "id": "english-more-59",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "rely on",
      "back": "片語｜依賴、仰賴",
      "example": "Many residents rely on public transportation.",
      "translation": "許多居民仰賴大眾運輸。",
      "group": "core"
    },
    "english-more-60": {
      "id": "english-more-60",
      "mode": "english",
      "meta": "共同英文｜原創認字練習",
      "front": "result in",
      "back": "片語｜造成、導致",
      "example": "The road closure resulted in longer travel times.",
      "translation": "道路封閉導致通行時間拉長。",
      "group": "core"
    }
  },
  "decks": {
    "day2": [
      "day2-01",
      "day2-02",
      "day2-03",
      "day2-04",
      "day2-05",
      "day2-06",
      "day2-07",
      "day2-08",
      "day2-09",
      "day2-10",
      "day2-11",
      "day2-12",
      "day2-13",
      "day2-14",
      "day2-15",
      "day2-16",
      "day2-17",
      "day2-18",
      "day2-19",
      "day2-20"
    ],
    "day1": [
      "day1-01",
      "day1-02",
      "day1-03",
      "day1-04",
      "day1-05",
      "day1-06",
      "day1-07",
      "day1-08",
      "day1-09",
      "day1-10",
      "day1-11",
      "day1-12",
      "day1-13",
      "day1-14",
      "day1-15",
      "day1-16",
      "day1-17",
      "day1-18",
      "day1-19",
      "day1-20"
    ],
    "terms": [
      "terms-1",
      "terms-2",
      "terms-3",
      "terms-4",
      "terms-5",
      "terms-6",
      "terms-7",
      "terms-8",
      "terms-9",
      "terms-10",
      "terms-11",
      "terms-12",
      "terms-13",
      "terms-14",
      "terms-15",
      "terms-16",
      "terms-17",
      "terms-18",
      "terms-19",
      "terms-20",
      "terms-21",
      "terms-22",
      "terms-23",
      "terms-24",
      "terms-25",
      "terms-26",
      "terms-27",
      "terms-28",
      "terms-29",
      "terms-30"
    ],
    "english": [
      "english-1",
      "english-2",
      "english-3",
      "english-4",
      "english-5",
      "english-6",
      "english-7",
      "english-8",
      "english-9",
      "english-10",
      "english-11",
      "english-12",
      "english-13",
      "english-14",
      "english-15",
      "english-16",
      "english-17",
      "english-18",
      "english-19",
      "english-20",
      "english-21",
      "english-22",
      "english-23",
      "english-24",
      "english-25",
      "english-26",
      "english-27",
      "english-28",
      "english-29",
      "english-30",
      "english-dec22-1",
      "english-dec22-2",
      "english-dec22-3",
      "english-dec22-4",
      "english-dec22-5",
      "english-dec22-6",
      "english-dec22-7",
      "english-dec22-8",
      "english-dec22-9",
      "english-dec22-10",
      "english-more-1",
      "english-more-2",
      "english-more-3",
      "english-more-4",
      "english-more-5",
      "english-more-6",
      "english-more-7",
      "english-more-8",
      "english-more-9",
      "english-more-10",
      "english-more-11",
      "english-more-12",
      "english-more-13",
      "english-more-14",
      "english-more-15",
      "english-more-16",
      "english-more-17",
      "english-more-18",
      "english-more-19",
      "english-more-20",
      "english-more-21",
      "english-more-22",
      "english-more-23",
      "english-more-24",
      "english-more-25",
      "english-more-26",
      "english-more-27",
      "english-more-28",
      "english-more-29",
      "english-more-30",
      "english-more-31",
      "english-more-32",
      "english-more-33",
      "english-more-34",
      "english-more-35",
      "english-more-36",
      "english-more-37",
      "english-more-38",
      "english-more-39",
      "english-more-40",
      "english-more-41",
      "english-more-42",
      "english-more-43",
      "english-more-44",
      "english-more-45",
      "english-more-46",
      "english-more-47",
      "english-more-48",
      "english-more-49",
      "english-more-50",
      "english-more-51",
      "english-more-52",
      "english-more-53",
      "english-more-54",
      "english-more-55",
      "english-more-56",
      "english-more-57",
      "english-more-58",
      "english-more-59",
      "english-more-60"
    ],
    "past": [
      "moea115-a-01",
      "moea115-a-02",
      "moea115-a-03",
      "moea115-a-04",
      "moea115-a-05",
      "moea115-a-06",
      "moea115-a-07",
      "moea115-a-08",
      "moea115-a-09",
      "moea115-a-10",
      "moea115-a-11",
      "moea115-a-12",
      "moea115-a-13",
      "moea115-a-14",
      "moea115-a-15",
      "moea115-a-16",
      "moea115-a-17",
      "moea115-a-18",
      "moea115-a-19",
      "moea115-a-20",
      "moea115-a-21",
      "moea115-a-22",
      "moea115-a-23",
      "moea115-a-24",
      "moea115-a-25",
      "moea115-a-26",
      "moea115-a-27",
      "moea115-a-28",
      "moea115-a-29",
      "moea115-a-30",
      "moea115-a-31",
      "moea115-a-32",
      "moea115-a-33",
      "moea115-a-34",
      "moea115-a-35",
      "moea115-a-36",
      "moea115-a-37",
      "moea115-a-38",
      "moea115-a-39",
      "moea115-a-40",
      "moea115-a-41",
      "moea115-a-42",
      "moea115-a-43",
      "moea115-a-44",
      "moea115-a-45",
      "moea115-a-46",
      "moea115-a-47",
      "moea115-a-48",
      "moea115-a-49",
      "moea115-a-50"
    ]
  }
};
