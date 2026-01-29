import React from 'react';
import { Toaster, toast } from 'sonner';
import './DrillSergeantToasts.css';

const DRILL_SERGEANT_QUOTES = {
    expense: [
        "YOU JUST SPENT MONEY ON STUFF YOU DON'T NEED, PRIVATE!",
        "WHATS THIS? ANOTHER WITHDRAWAL? YOU TRYING TO GO BROKE?",
        "THAT'S COMING OUT OF YOUR SAVINGS, SOLDIER!",
        "DROP AND GIVE ME 20 CALCULATION ERRORS!"
    ],
    income: [
        "INCOME RECEIVED! FINALLY SOME REINFORCEMENTS!",
        "ABOUT TIME SOMEONE PAID YOU! BACK TO WORK!",
        "REINFORCEMENTS CALLED IN! DON'T WASTE THEM!",
        "MISSION ACCOMPLISHED: FUNDS SECURED!"
    ],
    recurring: [
        "RECURRING PAYMENT DETECTED! PREPARE YOUR WALLET!",
        "AUTOMATED DRAIN IN PROGRESS! STEADY THE LINE!",
        "SUBSCRIPTION ATTACK! HOLD YOUR POSITION!"
    ],
    warning: [
        "BUDGET OVER 90%! ABANDON SHIP OR CUT THE CRAP!",
        "YOU'RE BLEEDING CASH, PRIVATE! PATCH IT UP!",
        "CRITICAL SPENDING DETECTED! DEFENSIVE MANEUVERS NOW!"
    ]
};

export const notifyDrillSergeant = (type, message) => {
    const quotes = DRILL_SERGEANT_QUOTES[type] || DRILL_SERGEANT_QUOTES.expense;
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    toast(randomQuote, {
        description: message,
        className: `drill-sergeant-toast toast-${type}`,
        duration: 5000,
    });
};

const DrillSergeantToasts = () => {
    return (
        <Toaster
            position="top-right"
            toastOptions={{
                className: 'drill-sergeant-container',
            }}
        />
    );
};

export default DrillSergeantToasts;
