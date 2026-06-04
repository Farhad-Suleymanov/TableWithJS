    let createBtn = document.querySelector(".add");
    let tbody = document.querySelector("tbody");
    let isEditing = false;
    createBtn.addEventListener("click", () => {
        if (isEditing){
            alert("Finish current row");
            return;
        }
        isEditing = true;
        let tr = document.createElement("tr");
        tbody.append(tr);
        let order = document.createElement("td");   
        order.classList.add("orderCls");
        let name = document.createElement("td");
        let surname = document.createElement("td");
        let salary = document.createElement("td");
        let operation = document.createElement("td");
        order.textContent = document.querySelectorAll("tbody tr").length;
        let inputName = document.createElement("input");
        let inputSurname = document.createElement("input");
        let inputSalary = document.createElement("input");
        
        name.append(inputName);
        surname.append(inputSurname);
        salary.append(inputSalary);
        let cancelBtn = document.createElement("button");
        let saveBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel";
        saveBtn.textContent = "Save";
        cancelBtn.style.backgroundColor = "red";
        cancelBtn.style.marginRight = "30px";
        saveBtn.style.backgroundColor = "green";
        operation.append(cancelBtn);
        operation.append(saveBtn);
        
        tr.append(order);
        tr.append(name);
        tr.append(surname);
        tr.append(salary);
        tr.append(operation);
        
        cancelBtn.addEventListener("click", () => {
            let result = confirm("Are you sure?");

        if (result) {
            tr.remove();
            isEditing = false;
        }
        orders = document.querySelectorAll(".orderCls");
        orders.forEach((i,j)=>{
            orders[j].textContent = j+1;
        })
            });
        
        saveBtn.addEventListener("click", () => {  
        cancelBtn.textContent = "Delete";
        if (saveBtn.textContent === "Save") {
            
            if (inputName.value == "" || inputSurname.value == "" || inputSalary.value == ""){
                alert("Fill all boxes");
            }
            else {
                let vName = inputName.value;
                let vSurname = inputSurname.value;
                let vSalary = inputSalary.value;
                name.textContent = vName;
                surname.textContent = vSurname;
                salary.textContent = vSalary;
            
                isEditing = false;
                saveBtn.textContent = "Update";
                saveBtn.style.backgroundColor = "orange";
        }
        
    }
        else if (saveBtn.textContent === "Update"){
            if (isEditing){
                alert("Finish current row");
            }
            else{
                isEditing = true;
                oldname = name.textContent;
                oldsurname = surname.textContent;
                oldsalary = salary.textContent;
                name.textContent = "";
                surname.textContent = "";
                salary.textContent = "";
                inputName = document.createElement("input");
                inputSurname = document.createElement("input");
                inputSalary = document.createElement("input");
                inputName.value = oldname;
                inputSurname.value = oldsurname;
                inputSalary.value = oldsalary;
                name.append(inputName);
                surname.append(inputSurname);
                salary.append(inputSalary);
                saveBtn.textContent = "Save";
                saveBtn.style.backgroundColor = "green";
            }
        }
        });
    });