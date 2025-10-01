let Balance = 500;
let input = document.querySelector("input");
let span = document.querySelector("span");
let history=[]

let showBalance = () => {
  span.innerText = Balance;
};


let Withdrow = () => {
  let amount = +input.value;
  if (Balance >= amount) {
let newTransaction=
    {
        BeforeBalance:Balance,
        Amount:amount,
        Type:'Withdrow',
        AfterBalance:Balance - amount,

    }
    history.push(newTransaction)
    showHistory()
    Balance -= amount;
  } else {
    swal.fire({
      icon: "error",
      title: `رصيض حضرتك${Balance}`,
    });
  }
  input.value = "";
  showBalance();
};



let Deposit = () => {
  let amount = +input.value;
  let newTransaction=
    {
        BeforeBalance:Balance,
        Amount:amount,
        Type:'Deposit',
        AfterBalance:Balance +  amount,

    }
    history.push(newTransaction)
    showHistory()

  Balance += amount;
  input.value = "";
  showBalance();
};
// خطوت اظهار الجدول


let tbody= document.querySelector("#tbody");
let showHistory = () => {
    tbody.innerHTML=''
    history.forEach((el,index)=>{
      row= `
        <tr>
           <td>${index}</td>
           <td>${el.BeforeBalance}</td>
           <td>${el.Amount}</td>
           <td>${el.Type}</td>
           <td>${el.AfterBalance}</td>
        </tr>`;
        tbody.innerHTML+=row


        

    })


  
};
