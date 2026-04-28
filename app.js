let count =document.querySelector('.numberOfProducts')
let amount=0
function addProduct(){
amount++
count.textContent=amount
}
// let star=document.querySelector('.star')
// star.forEach((st,index)=>{
//     st.addEventListener('click',()=>{
//         star.forEach((zvezda,i)=>{
//             if(zvezda<=index){
// zvezda.src='black star.png'
//             } else{
//                 zvezda.src='grey star.png'
//             }
//         })
//     })
// })

let stars = document.querySelectorAll('.star')

stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        
        stars.forEach((s, i) => {
            if (i <= index) {
                s.src = './images/black star.png'  
            } else {
                s.src = '/images/grey star.png'    
            }
        })

    })
})