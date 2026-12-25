import zod from "zod";

const validationSchema = zod.object({
    user_name:zod.string().min(1 , { message:"At least 1 character is required" }).max(100 , {message: "Maximum 100 character is allowed"}),
    user_email:zod.email(),
    user_subject:zod.string().min(1 , { message:"At least 1 character is required" }).max(100 , {message: "Maximum 100 character is allowed"}),
    user_subject_details:zod.string().min(1 , { message:"At least 1 character is required" })
});

export default validationSchema;