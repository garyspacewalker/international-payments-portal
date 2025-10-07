export const patterns = {
fullName: /^[A-Za-z][A-Za-z' -]{1,58}[A-Za-z]$/u, // 3-60 chars, letters/spaces/'-/'
idNumber: /^\d{13}$/,
accountNumber: /^\d{10,16}$/,
password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{12,128}$/,
amount: /^(?:0|[1-9]\d*)(?:\.\d{2})$/, // 2 decimals
currency: /^(ZAR|USD|EUR|GBP)$/,
provider: /^(SWIFT)$/,
swiftCode: /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/,
payeeAccountNumber: /^\d{10,16}$/,
};