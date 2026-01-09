import React from "react";
import Backdrop from "../Backdrop/Backdrop.tsx"

interface Props extends React.PropsWithChildren{
    show: boolean;
    title?: string;
    onClose?: () => void;
}

const Modal: React.FC<Props> = ({show, children, title='', onClose}) => {
    return (
        <>
            <Backdrop show={show} onClose={onClose}/>
            <div className={`custom-modal ${show ? 'open' : ''}`}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header border-bottom mb-5">
                            <h1 className="modal-title fs-5 text-center">{title}</h1>
                            <button
                                onClick={onClose}
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p>this is modal content</p>
                        </div>
                        <div className="mx-2 mt-4 modal-footer">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Modal;