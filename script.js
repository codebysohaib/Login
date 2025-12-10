  const userOption = document.getElementById("tooglePassword");
        let userPassword = document.getElementById("password");

        userOption.addEventListener('click' , function(){
            if(userPassword.type === "password"){
                userPassword.type = "text";
                userOption.innerHTML = "hide";
            }
            else{
                userPassword.type = "Password";
                userOption.innerHTML = "show";
            }
        });