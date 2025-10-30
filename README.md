# MyToken (ERC20 + Permit + Pausable + Burnable)

Профессиональный стартовый проект смарт‑контракта на Solidity с экосистемой **Hardhat**:
- Контракт **ERC20** c поддержкой **EIP‑2612 Permit** (подпись вместо approve), **Burnable**, **Pausable**, **Ownable** (из OpenZeppelin);
- Скрипт деплоя и примеры валидации событий;
- Тесты на JavaScript (Mocha/Chai);
- Конфиг под `.env` (ключи, RPC), готово к деплою в тестовые сети (Sepolia/Amoy/BSCTest и т.д.).

> Solidity ^0.8.24, OpenZeppelin Contracts ^5.

## 🚀 Быстрый старт

```bash
# Установка зависимостей
npm install

# Копируем .env.example -> .env и заполняем
cp .env.example .env

# Запуск тестов
npx hardhat test

# Компиляция
npx hardhat compile

# Деплой в локальную сеть Hardhat
npx hardhat node
npx hardhat run scripts/deploy.js --network localhost

# Деплой в Sepolia (пример)
npx hardhat run scripts/deploy.js --network sepolia
```
После деплоя адрес контракта будет записан в `deployments/<network>.json` и выведен в консоль.

## ⚙️ Переменные окружения
Создайте `.env` (пример в `.env.example`):
```
PRIVATE_KEY=0xabc...                 # приватный ключ деплоера (только для тестнета)
ETH_RPC_URL=https://...              # RPC провайдера (например, Sepolia)
ETHERSCAN_API_KEY=your_key_optional  # для верификации (опционально)
TOKEN_NAME=MyToken
TOKEN_SYMBOL=MTK
TOKEN_SUPPLY=1000000                 # начальный total supply (в токенах, до decimals)
```
> Никогда не храните боевые ключи в открытом виде.

## 🧪 Тест кейсы
- Инициализация имени/символа/decimals и mint на владельца;
- Transfer, Burn, Pause/Unpause;
- Permit (EIP‑2612): approve по подписи без on‑chain approve;
- Ролевые ограничения (только владелец может ставить на паузу).

## 🧰 Полезные команды
```bash
# Запустить локальный узел
npx hardhat node

# Запустить тесты с gas‑репортом
REPORT_GAS=true npx hardhat test

# Проверить размер байткода
npx hardhat size-contracts
```

## 📄 Лицензия
MIT
