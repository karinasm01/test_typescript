import React, { useState, useEffect, useCallback, useMemo } from 'react';

import '../Calculator.css'; 

type Operator = '/' | 'x' | '-' | '+' | '';
type Key = string;

const Calculator: React.FC = () => {
    const [a, setA] = useState<string>('');
    const [b, setB] = useState<string>('');
    const [znak, setZnak] = useState<Operator>('');
    const [finish, setFinish] = useState<boolean>(false);
    const [isNegative, setIsNegative] = useState<boolean>(false);

    const numbers: string[] = useMemo(() => ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.'], []);
    const action: string[] = useMemo(() => ['/', 'x', '-', '+'], []);

    const clearCalculate = useCallback(() => {
        setA('');
        setB('');
        setZnak('');
        setFinish(false);
        setIsNegative(false);
    }, []);

    const calculate = useCallback((numA: number, numB: number, operation: Operator): number | 'Error' => {
        switch (operation) {
            case '/':
                return numB === 0 ? 'Error' : numA / numB;
            case 'x':
                return numA * numB;
            case '-':
                return numA - numB;
            case '+':
                return numA + numB;
            default:
                return numA;
        }
    }, []);

    const handleKeyInput = useCallback((key: Key) => {
        if (key === '*') key = 'x'; 
        
        if (numbers.includes(key)) {
            let currentVal = (b === '' && znak === '') ? a : b;
            
            if (key === '.' && currentVal.includes('.')) return;

            if (b === '' && znak === '') {
                setA(prev => prev + key);
                setFinish(false);
            } else if (a !== '' && b !== '' && finish) {
                setB(key);
                setFinish(false);
                setIsNegative(false);
            } else {
                setB(prev => prev + key);
                setFinish(false);
            }
            return;
        }

        if (action.includes(key as Operator)) {
            if (a === '') setA('0');
            setZnak(key as Operator);
            return;
        }

        if (key === '=' || key === 'Enter') {
            if (a === '' || znak === '') return;
            const secondOperand = b === '' ? a : b;

            let numA = parseFloat(a);
            let numB = parseFloat(secondOperand);

            if (isNegative) numB = -numB;
            
            const result = calculate(numA, numB, znak);

            if (result === 'Error') {
                setA('Error');
                setZnak('');
                setB('');
                setFinish(true);
                setIsNegative(false);
                return;
            }

            setA(result.toString());
            setB(secondOperand);
            setFinish(true);
            setIsNegative(false);
            return;
        }

        if (key === 'Backspace') {
            const targetSet = b !== '' && !finish ? setB : setA;
            targetSet(prev => {
                if (prev === '') return '';
                return prev.slice(0, -1);
            });
            return;
        }
        
        if (key === 'm' || key === '+/-') { 
            setIsNegative(prev => !prev);
            return;
        }
        
        if (key === 'ac' || key === 'Delete') {
            clearCalculate();
            return;
        }
    }, [a, b, znak, finish, isNegative, numbers, action, calculate, clearCalculate]);


    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            handleKeyInput(event.key);
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyInput]);
    
    const displayValue = useMemo(() => {
        let value = '';
        if (finish) {
            value = a;
        } else if (b !== '') {
            value = b;
        } else if (a !== '') {
            value = a;
        } else {
            return '0';
        }
        
        if (isNegative && parseFloat(value) >= 0) {
            return `-${value}`;
        }
        return value;
    }, [a, b, isNegative, finish]);

    return (
        <div className="calculate">
            <div className="result">
                <p>{displayValue}</p>
            </div>
            <div className="buttons" onClick={(e) => {
                const target = e.target as HTMLElement;
                if (target.classList.contains('btn')) {
                    handleKeyInput(target.textContent || '');
                }
            }}>
                <div className="btn ac" onClick={clearCalculate}>AC</div>
                <div className="btn plus-minus" onClick={() => handleKeyInput('+/-')}>+/-</div>
                <div className="btn percent">%</div>
                <div className="btn division orange">/</div>

                <div className="btn seven">7</div>
                <div className="btn eight">8</div>
                <div className="btn nine">9</div>
                <div className="btn multiply orange">x</div>

                <div className="btn four">4</div>
                <div className="btn five">5</div>
                <div className="btn six">6</div>
                <div className="btn minus orange">-</div>

                <div className="btn one">1</div>
                <div className="btn two">2</div>
                <div className="btn three">3</div>
                <div className="btn plus orange">+</div>

                <div className="btn zero">0</div>
                <div className="btn dot">.</div>
                <div className="btn equal orange">=</div>
            </div>
        </div>
    );
};

export default Calculator;