function card(title,cname,views,months,time)
{
    let html=`<div class="card">
            <div class="image"><img
                    src="https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCSBvYvqbGE-MvssOtJ037kSGnEgA"
                    alt="Img" style="height: 25vh">
                <span class="time">
                    ${time}
                </span>
            </div>
            <div class="nav">
                <div class="title">
                    ${title}
                </div>
                <div class="cname">
                    ${cname}
                </div>
                <div class="views">
                    ${views}
                </div>
                <div class="months">
                    ${months}
                </div>
            </div>
        </div>`;
    document.querySelector(".container").innerHTML += html;
    if(views>9999 &&views<999999){
        views=Math.floor(views/1000) +"K";
    }
    else if(views>999999)
        views=Math.floor(views/100000) +"K";
    document.querySelector(".time").innerText = time;
    document.querySelector(".months").innerText = months;
    document.querySelector(".views").innerText = views;
    document.querySelector(".title").innerText = title;
    document.querySelector(".cname").innerText = cname;
}
card("How to make a website in 10 minutes","CodeWithHarry",1000000,"2 months ago","10:00");