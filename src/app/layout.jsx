import "./style/main.css";

export const metadata = {
  title: "Agenda de Compromissos",
  description: "Gerenciador de compromissos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="container">
        {children}
      </body>
    </html>
  );
}
