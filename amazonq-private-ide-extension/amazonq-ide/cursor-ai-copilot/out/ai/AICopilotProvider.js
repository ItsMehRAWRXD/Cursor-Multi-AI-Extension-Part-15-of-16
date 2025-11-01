"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AICopilotProvider = void 0;
const axios_1 = __importDefault(require("axios"));
class AICopilotProvider {
    constructor(context, webAuthManager) {
        this.sessionToken = null;
        this.context = context;
        this.webAuthManager = webAuthManager;
        this.loadSessionToken();
    }
    async loadSessionToken() {
        this.sessionToken = this.context.globalState.get('chatgpt_session_token', null);
    }
    async saveSessionToken(token) {
        this.sessionToken = token;
        await this.context.globalState.update('chatgpt_session_token', token);
    }
    async explainCode(code, language) {
        const prompt = `Please explain this ${language} code in detail:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\nProvide a clear explanation of what this code does, how it works, and any important concepts.`;
        return await this.sendRequest(prompt);
    }
    async refactorCode(code, language) {
        const prompt = `Please refactor this ${language} code to make it cleaner, more readable, and follow best practices:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\nProvide the refactored code with explanations of the improvements made.`;
        return await this.sendRequest(prompt);
    }
    async generateCode(prompt, language) {
        const fullPrompt = `Generate ${language} code for the following request: ${prompt}\n\nProvide clean, well-commented code that follows best practices.`;
        return await this.sendRequest(fullPrompt);
    }
    async optimizeCode(code, language) {
        const prompt = `Please optimize this ${language} code for better performance, readability, and maintainability:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\nProvide the optimized code with explanations of the optimizations made.`;
        return await this.sendRequest(prompt);
    }
    async chat(message) {
        return await this.sendRequest(message);
    }
    async sendRequest(prompt) {
        try {
            // Check if we have a session token
            if (!this.sessionToken) {
                throw new Error('Not authenticated. Please authenticate first.');
            }
            // Use ChatGPT web API
            const response = await axios_1.default.post('https://chatgpt.com/backend-api/conversation', {
                action: 'next',
                messages: [
                    {
                        id: this.generateId(),
                        role: 'user',
                        content: {
                            content_type: 'text',
                            parts: [prompt]
                        }
                    }
                ],
                model: 'gpt-4',
                parent_message_id: this.generateId(),
                conversation_id: null
            }, {
                headers: {
                    'Authorization': `Bearer ${this.sessionToken}`,
                    'Content-Type': 'application/json',
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                }
            });
            if (response.data && response.data.message) {
                return response.data.message.content.parts[0];
            }
            throw new Error('Invalid response from ChatGPT API');
        }
        catch (error) {
            console.error('AI request failed:', error);
            // If authentication fails, try to re-authenticate
            if (error.response?.status === 401) {
                this.sessionToken = null;
                await this.context.globalState.update('chatgpt_session_token', null);
                throw new Error('Authentication expired. Please re-authenticate.');
            }
            throw new Error(`AI request failed: ${error.message}`);
        }
    }
    generateId() {
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    }
    async authenticate() {
        try {
            const token = await this.webAuthManager.authenticate();
            await this.saveSessionToken(token);
        }
        catch (error) {
            throw new Error(`Authentication failed: ${error}`);
        }
    }
    async logout() {
        this.sessionToken = null;
        await this.context.globalState.update('chatgpt_session_token', null);
        await this.webAuthManager.logout();
    }
    isAuthenticated() {
        return this.sessionToken !== null;
    }
}
exports.AICopilotProvider = AICopilotProvider;
//# sourceMappingURL=AICopilotProvider.js.map