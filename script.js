const display = document.getElementById("display");
const historyDisplay = document.getElementById("history");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let result = "";

// Hàm kiểm tra xem ký tự có phải là toán tử không
function isOperator(char) {
    return ['+', '-', '*', '/', '×', '÷'].includes(char);
}

// Hàm kiểm tra xem chuỗi có kết thúc bằng toán tử không
function endsWithOperator(str) {
    if (!str) return false;
    const lastChar = str.trim().slice(-1);
    return isOperator(lastChar);
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;

        if (value === "C") {
            currentInput = "";
            result = "";
            display.textContent = "0";
            historyDisplay.textContent = "";
        }
        else if (value === "CE") {
            currentInput = "";
            display.textContent = "0";
        }
        else if (value === "⌫") {
            currentInput = currentInput.slice(0, -1);
            display.textContent = currentInput || "0";
        }
        else if (value === "=") {
            try {
                result = eval(currentInput);
                historyDisplay.textContent = currentInput + " =";
                display.textContent = result;
                currentInput = result.toString();
            } catch {
                display.textContent = "Error";
            }
        }
        else if (value === "+/-") {
            // Tìm vị trí của toán tử cuối cùng
            let lastOperatorIndex = -1;
            for (let i = currentInput.length - 1; i >= 0; i--) {
                if (isOperator(currentInput[i]) && i > 0) {
                    lastOperatorIndex = i;
                    break;
                }
            }

            if (lastOperatorIndex === -1) {
                // Không có toán tử, đổi dấu cả biểu thức
                if (currentInput.startsWith("-")) {
                    currentInput = currentInput.slice(1);
                } else if (currentInput) {
                    currentInput = "-" + currentInput;
                }
            } else {
                // Có toán tử, đổi dấu số sau toán tử cuối cùng
                let beforeOperator = currentInput.substring(0, lastOperatorIndex + 1);
                let afterOperator = currentInput.substring(lastOperatorIndex + 1);

                if (!afterOperator) {
                    // Nếu chưa có số sau toán tử, thêm dấu trừ
                    currentInput = beforeOperator + "-";
                } else if (afterOperator.startsWith("-")) {
                    // Nếu số đã âm, bỏ dấu trừ
                    afterOperator = afterOperator.slice(1);
                    currentInput = beforeOperator + afterOperator;
                } else {
                    // Nếu số dương, thêm dấu trừ
                    afterOperator = "-" + afterOperator;
                    currentInput = beforeOperator + afterOperator;
                }
            }
            display.textContent = currentInput || "0";
        }
        else if (value === "x²") {
            // Tìm vị trí của toán tử cuối cùng
            let lastOperatorIndex = -1;
            for (let i = currentInput.length - 1; i >= 0; i--) {
                if (isOperator(currentInput[i]) && i > 0) {
                    lastOperatorIndex = i;
                    break;
                }
            }

            if (lastOperatorIndex === -1) {
                // Không có toán tử, bình phương cả biểu thức
                result = Math.pow(eval(currentInput || "0"), 2);
                historyDisplay.textContent = `sqr(${currentInput})`;
                display.textContent = result;
                currentInput = result.toString();
            } else {
                // Có toán tử, chỉ bình phương số sau toán tử cuối cùng
                let beforeOperator = currentInput.substring(0, lastOperatorIndex + 1);
                let afterOperator = currentInput.substring(lastOperatorIndex + 1);

                if (afterOperator) {
                    result = Math.pow(eval(afterOperator), 2);
                    historyDisplay.textContent = `sqr(${afterOperator})`;
                    currentInput = beforeOperator + result.toString();
                    display.textContent = currentInput;
                }
            }
        }
        else if (value === "1/x") {
            // Tìm vị trí của toán tử cuối cùng
            let lastOperatorIndex = -1;
            for (let i = currentInput.length - 1; i >= 0; i--) {
                if (isOperator(currentInput[i]) && i > 0) {
                    lastOperatorIndex = i;
                    break;
                }
            }

            if (lastOperatorIndex === -1) {
                // Không có toán tử, nghịch đảo cả biểu thức
                result = 1 / eval(currentInput || "1");
                historyDisplay.textContent = `1/(${currentInput})`;
                display.textContent = result;
                currentInput = result.toString();
            } else {
                // Có toán tử, chỉ nghịch đảo số sau toán tử cuối cùng
                let beforeOperator = currentInput.substring(0, lastOperatorIndex + 1);
                let afterOperator = currentInput.substring(lastOperatorIndex + 1);

                if (afterOperator) {
                    result = 1 / eval(afterOperator);
                    historyDisplay.textContent = `1/(${afterOperator})`;
                    currentInput = beforeOperator + result.toString();
                    display.textContent = currentInput;
                }
            }
        }
        else if (value === "√x") {
            // Tìm vị trí của toán tử cuối cùng
            let lastOperatorIndex = -1;
            for (let i = currentInput.length - 1; i >= 0; i--) {
                if (isOperator(currentInput[i]) && i > 0) {
                    lastOperatorIndex = i;
                    break;
                }
            }

            if (lastOperatorIndex === -1) {
                // Không có toán tử, căn bậc hai cả biểu thức
                result = Math.sqrt(eval(currentInput || "0"));
                historyDisplay.textContent = `√(${currentInput})`;
                display.textContent = result;
                currentInput = result.toString();
            } else {
                // Có toán tử, chỉ căn bậc hai số sau toán tử cuối cùng
                let beforeOperator = currentInput.substring(0, lastOperatorIndex + 1);
                let afterOperator = currentInput.substring(lastOperatorIndex + 1);

                if (afterOperator) {
                    result = Math.sqrt(eval(afterOperator));
                    historyDisplay.textContent = `√(${afterOperator})`;
                    currentInput = beforeOperator + result.toString();
                    display.textContent = currentInput;
                }
            }
        }
        else if (value === "%") {
            result = eval(currentInput || "0") / 100;
            historyDisplay.textContent = `${currentInput} %`;
            display.textContent = result;
            currentInput = result.toString();
        }
        else {
            // Kiểm tra nếu giá trị nhập vào là toán tử (+, -, *, /)
            if (isOperator(value)) {
                // Nếu đã có input và không kết thúc bằng toán tử
                if (currentInput && !endsWithOperator(currentInput)) {
                    try {
                        // Tính toán kết quả trung gian
                        result = eval(currentInput);
                        historyDisplay.textContent = currentInput + " =";
                        currentInput = result.toString() + value;
                        display.textContent = currentInput;
                    } catch {
                        // Nếu có lỗi, chỉ thêm toán tử vào
                        currentInput += value;
                        display.textContent = currentInput;
                    }
                } else if (currentInput && endsWithOperator(currentInput)) {
                    // Nếu đã có toán tử ở cuối, thay thế bằng toán tử mới
                    currentInput = currentInput.slice(0, -1) + value;
                    display.textContent = currentInput;
                } else {
                    // Nếu chưa có input, thêm toán tử vào
                    currentInput += value;
                    display.textContent = currentInput;
                }
            } else {
                // Nếu không phải toán tử, thêm vào input bình thường
                currentInput += value;
                display.textContent = currentInput;
            }
        }
    });
});
