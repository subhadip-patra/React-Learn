import { useFormStatus } from "react-dom";

function CustomerForm() {
    const {pending}=useFormStatus();

  return (
    <>
      <input type="text" placeholder="username" />
      <br/>
      <input type="text" placeholder="password" />
      <br />
      <br/>
      <button disabled={pending}>{pending?"submitting":"submit"}</button>
    </>
  );
}
export default CustomerForm;
