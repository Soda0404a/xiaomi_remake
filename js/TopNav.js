// 网络请求获取数据：fetch
let topNavData = []
fetch("../data/navList.json")
    .then(res => res.json())
    .then(data =>{
        console.log(data);
        topNavData = data
    })

//视图渲染
function renderNavBar(data){
    const navBar = document.querySelector(".nav-bar ul");

    //清空现有内容
    navBar.innerHTML = "";
    
    //添加第一个特殊项 li
    const firstLi = document.createElement("li");
    firstLi.innerHTML = '<a href="#"><img src="./images/liugou.gif" alt=""></a>'
    navBar.appendChild(firstLi);
}

    //动态生成其他列表项
    data.forEach((navItem,index) => {
        console.log(navItem);

        const li = document.createElement("li");
        li.innerHTML = `<a href="#">${ navItem.name }</a>`
        
    });