// 현재 페이지가 다 로드되었다면, 페이지가 다 열려있음
window.onload = function() {
    const ssn1 = document.getElementById("ssn1")
    ssn1.addEventListener("keyup", () => {
        if(ssn1.value.length >= 6){
            document.getElementById("ssn2").focus()
        }
    })

    const ssn = document.querySelectorAll(".ssn") // class ssn
    ssn.forEach((s) => {
        console.log(s)  // 객체가 반복해서 출력됨
        s.addEventListener("input", () => {
            document.getElementById("ssncheck").value = "n"
        })
    })
}
// 주민등록 앞자리가 다 채워지면 커서가 뒷자리로 넘어가게끔 이벤트를 만들어줌

function sendit() {
    // 객체
    const userid = document.getElementById("userid")
    const userpw = document.getElementById("userpw")
    const userpw_re = document.getElementById("userpw_re")
    const name = document.getElementById("name")
    const hp = document.getElementById("hp")
    const email = document.getElementById("email")
    const ssncheck = document.getElementById("ssncheck")



    const expIdText = /^[A-Za-z0-9]{4,20}$/
    /*
        (?=.*): 어디엔가 원하는 패턴이 하나라도 있어야 함
        (?=.*[A-Za-z]): 영문자가 최소 1개 이상 있어야 함
        (?=.*\d): 숫자가 최소 1개 이상 있어야 함
        (?=.*[!@#$%^&*()]): 제시된 특수 문자가 최소 1개 이상 있어야 함
    */
    const expPwText = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()])[A-Za-z\d!@#$%^&*()]{8,20}$/
    const expNameText = /^[가-힣]{2,4}$/
    const expHpText = /^\d{3}-[0-9]{3,4}-[0-9]{4}$/
    const expEmailText = /^[A-Za-z0-9\-\.]+@[A-Za-z0-9\-]+\.[A-Za-z]+$/
    
    // if문 순서도 html 순서에 맞추는 것이 좋음
    if(userid.value === ""){
        alert("아이디를 입력하세요")
        userid.focus() // 커서 깜빡임
        return false
    }

    if(!expIdText.test(userid.value)){
        alert("아이디는 4자 이상 20자 이하의 영문자 또는 숫자로 입력하세요")
        userid.focus()
        return false
    }

    if(!expPwText.test(userpw.value)){
        alert("비밀번호는 8자이상 20이하의 영문자, 숫자, 특수문자를 한자이상 꼭 포함해야합니다")
        userpw.focus()
        return false
    }

    if(userpw.value != userpw_re.value){
        alert("비밀번호와 비밀번호 확인이 일치하지 않습니다")
        userpw_re.focus()
        return false
    }

    if(!expNameText.test(name.value)){
        alert("이름은 한글로 2글자 이상 작성하여야 합니다")
        name.focus()
        return false
    }

    if(!expHpText.test(hp.value)){
        alert("휴대폰번호 형식이 일치하지 않습니다\n하이픈을 꼭 입력하세요")
        hp.focus()
        return false
    }

    if(!expEmailText.test(email.value)){
        alert("이메일 형식에 맞춰 작성하여야 합니다")
        email.focus()
        return false
    }

    if(ssncheck.value === n){
        alert("주민등록번호 검증버튼을 눌러주세요")
        return false
    }
}

function checkSsn(){
    let ssncheck = document.getElementById("ssncheck")
    const ssn1 = document.getElementById("ssn1").value
    const ssn2 = document.getElementById("ssn2").value
    const ssn = ssn1 + ssn2 
    let numbers = [2, 3, 4, 5, 6, 7, 8, 9, 2, 3, 4, 5]
    if (ssn.length !==13){
        alert("주민등록번호는 13자리를 입력해야합니다")
        ssn1.focus()
        return false
    }
    let total = 0
    for(let j=0; j<=12; j++){
        function sum(...numbers){
            for (let num of numbers) {
                total += ssn[j] * numbers[j]
            }
        }
    }

    const total_di = total % 11
    if (total_di >= 10){
        const total_ab = total_db % 10
    }

    const total_ab = 11 - total_di

    if(ssn[12] !== total_ab){
        alert("인증 실패하였습니다. 주민등록번호를 다시 입력해주세요")
        ssncheck.value = 'y'
        return false
    }else{
        alert("인증에 성공했습니다")
        return true
    }
}

/*
    강사님 코드
    function checkSsn()
        const ssn1 = document.getElementById("ssn1")
        const ssn2 = document.getElementById("ssn2")
        const ssn = ssn1.value + ssn2.value

        const weights = [2, 3, 4, 5, 6, 7, 8, 9, 2, 3, 4, 5]
        let result = 0;

        for(let i=0; i<weights.length; i++){
            result += parseInt(ssn[i] * weights[i])
        }
        result = (11- (result % 11)) % 10

        if(reslut == parseInt(ssn[12])){
            alert("유효한 주민등록번호입니다")
        }else{
            alert("유효하지 않은 주민등록번호입니다")    
        }
*/