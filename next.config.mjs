/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Edição 2026 encerrada: o site é só a página inicial. As abas antigas
  // levam pra ela (temporário, pra poder reativar em 2027).
  async redirects() {
    return ["/artistas", "/prodigios", "/revelacoes", "/categorias", "/evento", "/projetos-2027"].map(
      (source) => ({ source, destination: "/", permanent: false })
    );
  },
};

export default nextConfig;
