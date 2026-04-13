import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import LoginModal from './LoginModal';

export default function GlobalLoginPopup() {
    const { user, loading } = useContext(AuthContext);
    const [showPopup, setShowPopup] = useState(false);
    const [hasDismissed, setHasDismissed] = useState(false);

    useEffect(() => {
        // Wait until auth state is loaded to prevent flashing
        if (!loading && !user && !hasDismissed) {
            const timer = setTimeout(() => {
                setShowPopup(true);
            }, 1000); // Small 1-second delay so it's not jarring immediately on load

            return () => clearTimeout(timer);
        } else if (user) {
            setShowPopup(false);
        }
    }, [user, loading, hasDismissed]);

    if (!showPopup) return null;

    return (
        <LoginModal close={() => {
            setShowPopup(false);
            setHasDismissed(true); // Don't show it again after they close it this session
        }} />
    );
}
