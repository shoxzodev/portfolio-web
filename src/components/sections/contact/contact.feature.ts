import validationSchema from "../../../validation/form-validation";

function contactFeature() {
   const 
    user_name = document.getElementById("user_name") as HTMLInputElement,
    user_email = document.getElementById("user_email") as HTMLInputElement,
    user_subject = document.getElementById("user_subject") as HTMLInputElement,
    user_subject_details = document.getElementById("user_subject_details") as HTMLInputElement,
    submitBtn = document.getElementById("submit") as HTMLButtonElement;

    submitBtn!.onsubmit = (e:SubmitEvent) => {
        e.preventDefault();
        const inputValueObject = {
            user_name:user_name.value,
            user_email:user_email.value,
            user_subject:user_subject.value,
            user_subject_details:user_subject_details.value
        };

        const inputValueArray = ["user_name" , "user_email" , "user_subject" , "user_subject_details"];
        const schema = validationSchema().safeParse(inputValueObject);

        if(!schema.error)
            return inputValueArray.forEach(item => {
                const inputEl = document.getElementById(item) as HTMLInputElement;
                inputEl.style.border = "";
                inputEl.nextElementSibling!.innerHTML = "";
            });

        const validationObject:{path:string[] , message:string}[] = JSON.parse(schema.error!.message);
        const restObject = validationObject.reduce((acc:string[] , item) => {
            acc.push(item.path[0]);
            return acc;
        } , []);

        function makeActive(active:boolean , item:string):void {
            const inputEl = document.getElementById(item) as HTMLInputElement;
            const n = validationObject.find(items => items.path[0] == item );

            inputEl.style.border = active ? "1px solid red" : "";
            inputEl.nextElementSibling!.innerHTML = active ? n!.message : "";
        }

        inputValueArray.forEach(item => restObject.includes(item) ? makeActive(true , item ) : makeActive(false , item));
    }
}

export default contactFeature;