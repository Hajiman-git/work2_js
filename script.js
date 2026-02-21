
let expenses = [];

function addExpense(title, amount, category) {
    const newExpense = {
        id: expenses.length + 1,
        title: title,
        amount: amount,
        category: category
    };
    
    expenses.push(newExpense);
    console.log("Добавлен расход:", newExpense);
    return newExpense;
}

function printAllExpenses() {
    console.log("Все расходы:");
    console.log(expenses);
}


function getTotalAmount() {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    console.log("Общая сумма расходов:", total, "руб.");
    return total;
}

function getExpensesByCategory(category) {
    const filtered = expenses.filter(expense => expense.category === category);
    const total = filtered.reduce((sum, expense) => sum + expense.amount, 0);
    
    console.log("Расходы в категории '" + category + "':");
    console.log(filtered);
    console.log("Сумма по категории:", total, "руб.");
    
    return filtered;
}

function findExpenseByTitle(searchText) {
    const found = expenses.find(expense => expense.title.includes(searchText));
    
    if (found) {
        console.log("Найден расход:", found);
        
        const additionalText = prompt("Введите текст для добавления к названию:");
        if (additionalText) {
            found.title = found.title + " " + additionalText;
            console.log("Название обновлено:", found.title);
        }
        
        return found;
    }
    
    console.log("Расход с текстом '" + searchText + "' не найден");
    return null;
}

const expenseTracker = {
    expenses: expenses,
    
    addExpense: function(title, amount, category) {
        return addExpense(title, amount, category);
    },
    
    printAllExpenses: function() {
        printAllExpenses();
    },
    
    getTotalAmount: function() {
        return getTotalAmount();
    },
    
    getExpensesByCategory: function(category) {
        return getExpensesByCategory(category);
    },
    
    findExpenseByTitle: function(text) {
        return findExpenseByTitle(text);
    },
    
    deleteExpenseById: function(id) {
        const index = expenses.findIndex(expense => expense.id === id);
        
        if (index === -1) {
            console.log("Расход с ID", id, "не найден");
            return false;
        }
        
        const deleted = expenses[index];
        expenses.splice(index, 1);
        console.log("Удален расход:", deleted);
        return true;
    },
    
    getCategoryStatistics: function() {
        const categories = {};
        
        const uniqueCategories = expenses
            .map(expense => expense.category)
            .filter((category, index, self) => self.indexOf(category) === index);
        
        uniqueCategories.forEach(category => {
            const categoryExpenses = expenses.filter(expense => expense.category === category);
            const total = categoryExpenses.reduce((sum, expense) => sum + expense.amount, 0);
            
            categories[category] = {
                expenses: categoryExpenses,
                count: categoryExpenses.length,
                total: total,
                average: total / categoryExpenses.length
            };
        });
        
        console.log("Статистика по категориям:");
        console.log(categories);
        
        return categories;
    },
    
    validateExpense: function(title, amount, category) {
        if (!title) {
            console.log("Ошибка: название не может быть пустым");
            return false;
        }
        if (amount <= 0) {
            console.log("Ошибка: сумма должна быть больше 0");
            return false;
        }
        if (!category) {
            console.log("Ошибка: категория не может быть пустой");
            return false;
        }
        return true;
    }
};


console.log("ТЕСТИРУЕМ ТРЕКЕР РАСХОДОВ");
console.log("");

expenseTracker.addExpense("Кофе", 150, "Еда");
expenseTracker.addExpense("Обед", 350, "Еда");
expenseTracker.addExpense("Такси", 300, "Транспорт");
expenseTracker.addExpense("Кино", 500, "Развлечения");

console.log("");

expenseTracker.printAllExpenses();

console.log("");

expenseTracker.getTotalAmount();

console.log("");

expenseTracker.getExpensesByCategory("Еда");

console.log("");

expenseTracker.getCategoryStatistics();

console.log("");

expenseTracker.deleteExpenseById(2);

console.log("");

expenseTracker.printAllExpenses();

console.log("");

console.log("ПРОВЕРКА ОШИБОК:");
if (expenseTracker.validateExpense("", -100, "Еда")) {
    expenseTracker.addExpense("", -100, "Еда");
} else {
    console.log("Расход не добавлен из-за ошибки в данных");
}



