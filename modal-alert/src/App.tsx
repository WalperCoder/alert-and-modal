import { useState } from 'react'
import './App.css'
import Modal from "./components/UI/Modal/Modal.tsx";
import 'bootstrap/dist/css/bootstrap.min.css'
import Alert from "./components/UI/Alert/Alert.tsx";

const App = () => {
    const [alertType, setAlertType] = useState<null | 'success' | 'warning'>(null);
    const [showModal, setShowModal] = useState(false);

    const closeAlert = () => {
        setAlertType(null);
    };

  return (
    <>
        <div className="container">
            <div className="ms-1">
                <button
                    type="button"
                    className="btn btn-outline-success rounded-5 p-3"
                    onClick={() => setShowModal(true)}
                >Modal window</button>
            </div>
            <div className="mt-5">
                <div className="d-flex gap-3 mb-4">
                    <button
                        className="btn btn-success me-5"
                        onClick={() => setAlertType('success')}
                    >
                        Show success alert
                    </button>
                    <button
                        className="btn btn-warning"
                        onClick={() => setAlertType('warning')}
                    >
                        Show warning alert
                    </button>
                </div>

                {alertType === 'success' && (
                    <Alert type="success" onDismiss={closeAlert}>
                        This is a success type alert
                    </Alert>
                )}

                {alertType === 'warning' && (
                    <Alert type="warning" onDismiss={closeAlert}>
                        This is a warning type alert
                    </Alert>
                )}
            </div>
        </div>

        <Modal show={showModal} title='Some kinda modal title' onClose={() => setShowModal(false)}>
            <div className="row justify-content-end ms-2 mt-5">
                <button className="btn btn-danger col-5" onClick={() => setShowModal(false)}>close</button>
                <button className="btn btn-primary col-6 ms-2 px-2" onClick={() =>{
                    setShowModal(false);
                    alert('Yeah, this is the "continue" button')
                }}>continue</button>
            </div>
        </Modal>



    </>
  )
};

export default App
