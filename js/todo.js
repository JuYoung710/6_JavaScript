// 객체 불러오기
const todoInput = document.getElementById("todoInput")
const addbtn = document.getElementById("addBtn")
const todoList = document.getElementById("todoList")
const remainingCount = document.getElementById("remainingCount")
const totalCount = document.getElementById("totalCount")

// 상태를 메모리에만 저장(새로고침하면 사라짐)
const todos = [] // 빈 배열 생성

//화면 그리기
function render() {
    todoList.innerHTML = "" // li 태그 비우기
    // [{text:"아침식사", done-false}, {text:"운동하기", done=false}, ...]
    // {text:"아침식사", done-false} => 첫번째 todo이고 index는 0번
    todos.forEach((todo, index) => {
        const li = document.createElement("li") // <li></li>
        if (todo.done) li.classList.add("done")  // classlist는 li 태그에 class항목을 만들어줌 : <li class-done></li>
        
        const left = document.createElement("div") // <div></div>
        left.className = "left"   // <div class="left"></div>
        
        const checkbox = document.createElement("input")   // <input></input>
        checkbox.type = "checkbox"   // <input type="checkbox"></input>
        checkbox.checked = todo.done  // <input type="checkbox" checked="false"></input>
        checkbox.addEventListener("change", () => {
            todo.done = checkbox.checked
            render()  // 화면 다시 갱신
            // change: 내장되어 있는 이벤트
        })


        const text = document.createElement("span")   // <span></span>
        text.className = "todo-text"  // <span class="todo-text"></span>
        text.textContent = todo.text   // <span class="todo-text">아침식사</span>
        
        const delBtn = document.createElement("button")  // <button></button>
        delBtn.type = "button" // <button type="button"></button>
        delBtn.className = "delete-btn"
        delBtn.textContent = "삭제"  // <button type="button">삭제</button>
        delBtn
        delBtn.addEventListener("click", () => {
            todos.splice(index,1)  // 해당 부분만 삭제
            render()
        } )

        left.appendChild(checkbox)
        left.appendChild(text)
        left.appendChild(delBtn)
        
        li.appendChild(left)  // ul태그에 만든 것을 가져다 붙임
        todoList.appendChild(li)
    }) 
    updateCounts() 
    // 배열에 요소가 있다면 개수만큼 forEach(반복문)을 실행
}

function updateCounts() {
    const total = todos.length
    const remaining = todos.filter((t) => !t.done).length
    remainingCount.textContent = String(remaining)
    totalCount.textContent = String(total)
}

// 함수나 메서드는 필요없는 값을 팅겨내는 코드를 먼저 작성하는 것이 좋음 
function addTodo() {
    const text = todoInput.value.trim() // 양 끝 공백자 제거
    if(!text) return
    todos.push({ text: text, done: false })  
    // 배열이니까 push 가능
    // 자바스크립트는 키와 value가 같으면 하나만 작성가능(':text'가 생략 가능)
    todoInput.value = ""  // 입력창 비우기
    todoInput.focus()

    render() // 화면 다시 갱신
}

addbtn.addEventListener("click", addTodo)

todoInput.addEventListener("keydown",(e) => {
    if(e.key === "Enter") addTodo()
})

render()