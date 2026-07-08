
fetch('https://forkify-api.jonas.io/api/v2/recipes?search=pizza')
    .then(function (element) {
        return element.json()

    })
    .then(function (alldata) {
        var data = alldata.data.recipes;
        var mytext = "";
        for (var i = 0; i < data.length; i++) {
            var box = ` <div class="col-md-4  text-center style="margin-bottom:30px; display:inline-block;">
                         <img src="${data[i].image_url}" style="  width:100%; height:300px;  class="img-fluid" >
                          <h2>${data[i].title} </h2>
                          <h5>${data[i].id}  </h5>
                          </div>`
            mytext = mytext + box;



            document.querySelector(".text").innerHTML = mytext;
        }
    }


    )












