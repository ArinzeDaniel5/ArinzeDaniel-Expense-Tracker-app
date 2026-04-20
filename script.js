const balance=document.getElementById("balance");
const income=document.getElementById("income");
const expense=document.getElementById("expense");
const list=document.getElementById("list");
const form=document.getElementById("form");
const text=document.getElementById("text");
const amount=document.getElementById("amount");
//GET FROM LOCAL STORAGE
let transactions=JSON.parse(localStorage.getItem("transactions"))|| [];
//ADD TRANSACTION 
function addTransaction(e){
    e.preventDefault();
    const transaction={
        id:Date.now(),
        text:text.value,
        amount:+amount.value
    };
    transactions.push(transaction);
    updateLocalStorage();
    updateUI();
    text.value="";
    amount.value="";
};
form.addEventListener("submit",addTransaction);
//UPDATE UI
function updateUI(){
    list.innerHTML="";
    transactions.forEach(t=>{
        const li=document.createElement("li");
        li.classList.add(t.amount>0?"plus":"minus");
        li.innerHTML=`
        ${t.text}<span>#${t.amount}</span>
        <button class="delete-btn"onclick="removeTransaction(${t.id})">X</button>
        `
        ;
        list.appendChild(li);
    });
    const amounts=transactions.map(t=>t.amount);
    const total=amounts.reduce((acc,item)=>acc+item,0);
    const inc=amounts.filter(a=>a>0).reduce((acc,a)=>acc+a,0);
    const exp = amounts.filter(a => a < 0).reduce((acc, a) => acc + a, 0);
    balance.innerText=`#${total.toFixed(2)}`;
    income.innerText=`#${inc.toFixed(2)}`;
    expense.innerText=`#${Math.abs(exp).toFixed(2)}`;
}
//REMOVE TRANSACTION 
function removeTransaction(id){
    transactions=transactions.filter(t=>
        t.id!==id);
        updateLocalStorage();
        updateUI();
}
//LOCAL STORAGE
function updateLocalStorage(){
    localStorage.setItem("transactions",JSON.stringify(transactions));
}
updateUI();