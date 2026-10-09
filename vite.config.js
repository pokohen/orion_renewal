import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    // 상대 경로로 빌드해서 어느 경로에 배포해도 동작하도록
    base: './',
    plugins: [react()],
});
