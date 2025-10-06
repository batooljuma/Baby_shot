import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 

const NotificationService = {
  showNotification: (type, title, message) => {
    toast[type](message, {
        position: "bottom-left",
        autoClose: 5000,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  },
};

export default NotificationService;
