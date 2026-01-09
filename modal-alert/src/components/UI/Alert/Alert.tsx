import React from 'react';
import type {IAlert} from "../../../types";


interface Props {
    type: IAlert;
    onDismiss?: () => void;
    clickDismissable?: boolean;
    children: React.ReactNode;
}

const Alert: React.FC<Props> = ({type, onDismiss, clickDismissable, children,}) => {
    const handleClick = () => {
        if (clickDismissable && onDismiss) {
            onDismiss();
        }
    };

    return (
        <div
            className={`alert alert-${type} d-flex justify-content-between align-items-center`}
            onClick={handleClick}
            style={{ cursor: clickDismissable ? 'pointer' : 'default' }}
        >
            <div>{children}</div>

            {!clickDismissable && onDismiss && (
                <button
                    type="button"
                    className="btn-close"
                    onClick={onDismiss}
                />
            )}
        </div>
    );
};

export default Alert;