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
      "translation": "請核實申請人的身分。"
    },
    "english-2": {
      "id": "english-2",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "confirm",
      "back": "動詞｜確認",
      "example": "Can you confirm the meeting time?",
      "translation": "你能確認會議時間嗎？"
    },
    "english-3": {
      "id": "english-3",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "postpone",
      "back": "動詞｜延後、延期",
      "example": "We postponed the meeting until Friday.",
      "translation": "我們把會議延到星期五。"
    },
    "english-4": {
      "id": "english-4",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "shortage",
      "back": "名詞｜短缺",
      "example": "There is a shortage of raw materials.",
      "translation": "原料短缺。"
    },
    "english-5": {
      "id": "english-5",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "comply with",
      "back": "片語｜遵守、符合",
      "example": "All staff must comply with safety regulations.",
      "translation": "所有員工都必須遵守安全規定。"
    },
    "english-6": {
      "id": "english-6",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "contradictory",
      "back": "形容詞｜互相矛盾的",
      "example": "The two reports reached contradictory conclusions.",
      "translation": "兩份報告得出了互相矛盾的結論。"
    },
    "english-7": {
      "id": "english-7",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "expire",
      "back": "動詞｜到期、失效",
      "example": "The agreement expires in June.",
      "translation": "這份協議在六月到期。"
    },
    "english-8": {
      "id": "english-8",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "determine",
      "back": "動詞｜查明、確定",
      "example": "We need to determine the cause of the outage.",
      "translation": "我們需要查明服務中斷的原因。"
    },
    "english-9": {
      "id": "english-9",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "estimate",
      "back": "名詞／動詞｜估計、估算",
      "example": "Could you provide a cost estimate?",
      "translation": "你可以提供一份成本估算嗎？"
    },
    "english-10": {
      "id": "english-10",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "suspicious",
      "back": "形容詞｜可疑的",
      "example": "Report any suspicious activity.",
      "translation": "請回報任何可疑活動。"
    },
    "english-11": {
      "id": "english-11",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "legitimate",
      "back": "形容詞｜正當的、真實可信的",
      "example": "Check whether the request is legitimate.",
      "translation": "確認這項請求是否真實可信。"
    },
    "english-12": {
      "id": "english-12",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "attachment",
      "back": "名詞｜附件",
      "example": "The email included an attachment.",
      "translation": "這封電子郵件附了一份檔案。"
    },
    "english-13": {
      "id": "english-13",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "outage",
      "back": "名詞｜服務中斷、停電",
      "example": "The outage lasted for an hour.",
      "translation": "服務中斷持續了一小時。"
    },
    "english-14": {
      "id": "english-14",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "permission",
      "back": "名詞｜許可、權限",
      "example": "You need written permission to enter.",
      "translation": "你需要書面許可才能進入。"
    },
    "english-15": {
      "id": "english-15",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "available",
      "back": "形容詞｜可取得的、可使用的、有空的",
      "example": "The booking system is available online.",
      "translation": "預約系統可在線上使用。"
    },
    "english-16": {
      "id": "english-16",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "temporary",
      "back": "形容詞｜暫時的",
      "example": "We granted temporary access.",
      "translation": "我們提供了臨時存取權限。"
    },
    "english-17": {
      "id": "english-17",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "document",
      "back": "動詞｜記錄、留下書面紀錄",
      "example": "Please document every change.",
      "translation": "請把每項變更都記錄下來。"
    },
    "english-18": {
      "id": "english-18",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "data breach",
      "back": "名詞｜資料外洩事件",
      "example": "The team responded to a data breach.",
      "translation": "團隊處理了一起資料外洩事件。"
    },
    "english-19": {
      "id": "english-19",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "recovery",
      "back": "名詞｜復原、恢復",
      "example": "The team practiced its recovery plan.",
      "translation": "團隊演練了復原計畫。"
    },
    "english-20": {
      "id": "english-20",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "apply to",
      "back": "片語｜適用於",
      "example": "The policy applies to all employees.",
      "translation": "這項政策適用於所有員工。"
    },
    "english-21": {
      "id": "english-21",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "be responsible for",
      "back": "片語｜負責",
      "example": "She is responsible for reviewing access rights.",
      "translation": "她負責審查存取權限。"
    },
    "english-22": {
      "id": "english-22",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "respond to",
      "back": "片語｜回應、處理",
      "example": "We responded to the incident immediately.",
      "translation": "我們立刻處理了該事件。"
    },
    "english-23": {
      "id": "english-23",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "fill in for",
      "back": "片語｜暫代、代班",
      "example": "Can you fill in for me tomorrow?",
      "translation": "你明天可以幫我代班嗎？"
    },
    "english-24": {
      "id": "english-24",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "reserve",
      "back": "動詞｜預約、保留",
      "example": "You can reserve a room online.",
      "translation": "你可以在線上預約房間。"
    },
    "english-25": {
      "id": "english-25",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "promptly",
      "back": "副詞｜迅速地、立即地",
      "example": "Please cancel your booking promptly.",
      "translation": "請儘快取消你的預約。"
    },
    "english-26": {
      "id": "english-26",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "in contrast",
      "back": "轉折語｜相較之下",
      "example": "The old process was slow. In contrast, the new one is fast.",
      "translation": "舊流程很慢。相較之下，新流程很快。"
    },
    "english-27": {
      "id": "english-27",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "contribute to",
      "back": "片語｜促成、助長",
      "example": "Lower demand contributed to the reduction in energy use.",
      "translation": "需求下降促成了能源使用量的減少。"
    },
    "english-28": {
      "id": "english-28",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "unless",
      "back": "連接詞｜除非",
      "example": "Attend the briefing unless you have prior approval to be absent.",
      "translation": "除非事先獲准缺席，否則請出席簡報。"
    },
    "english-29": {
      "id": "english-29",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "by Friday",
      "back": "片語｜最遲在星期五",
      "example": "Submit the report by Friday.",
      "translation": "最遲在星期五交報告。"
    },
    "english-30": {
      "id": "english-30",
      "mode": "english",
      "meta": "英文單字・先回想中文",
      "front": "until",
      "back": "介系詞／連接詞｜直到",
      "example": "The office will remain closed until Monday.",
      "translation": "辦公室會關閉到星期一。"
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
      "english-30"
    ]
  }
};
