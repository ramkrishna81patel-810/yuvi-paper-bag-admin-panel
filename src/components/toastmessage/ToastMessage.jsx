
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ToastMessage = () => {
    return (
        <ToastContainer
            position="top-right"
            autoClose={3000}

        />
    );
};

export const showToast = (response) => {
    const status = response?.paylaod?.status;
    const message = response?.payload?.message || response?.payload

    if (status >= 200 && status < 300) {
        toast.success(message);
    } else if (status >= 400 && status < 500) {
        toast.warning(message);
    } else if (status >= 500) {
        toast.error(message);
    } else {
        toast.info(message);
    }
};

export default ToastMessage;
