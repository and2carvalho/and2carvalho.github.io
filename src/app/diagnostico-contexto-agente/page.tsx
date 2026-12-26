import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diagnóstico de contexto para agentes de IA — André Carvalho",
  description:
    "Revisão prática do contexto, das permissões e das evidências usadas por um fluxo de agente de IA.",
  alternates: { canonical: "https://and2carvalho.github.io/diagnostico-contexto-agente/" },
};

const email = "and2carvalho@gmail.com";
const subject = encodeURIComponent("Diagnóstico de contexto para agente de IA — piloto");

export default function DiagnosticoContextoPage() {
  return (
    <main lang="pt-BR" style={{ minHeight: "100vh", background: "#f7f5f0", color: "#17251f", fontFamily: "Arial, sans-serif", padding: "32px 20px 80px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <a href="/" style={{ color: "#286a53", textDecoration: "none" }}>← André Carvalho</a>
        <p style={{ marginTop: 72, color: "#286a53", fontSize: 13, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>Sistemas de IA · piloto focado</p>
        <h1 style={{ maxWidth: 760, fontSize: "clamp(42px, 8vw, 76px)", lineHeight: 1.02, letterSpacing: "-.045em", margin: "18px 0 24px" }}>Saiba o que seu agente de IA pode ver antes de agir.</h1>
        <p style={{ maxWidth: 690, color: "#53645a", fontSize: 20, lineHeight: 1.65 }}>Uma revisão prática de um fluxo de agente: o contexto que recebe, as permissões que tem e as evidências disponíveis para entender suas decisões.</p>
        <a href={`mailto:${email}?subject=${subject}`} style={{ display: "inline-block", marginTop: 20, padding: "16px 24px", borderRadius: 8, background: "#1f624b", color: "white", fontSize: 16, fontWeight: 700, textDecoration: "none" }}>Começar pelo diagnóstico · R$ 750</a>
        <p style={{ color: "#68776f", fontSize: 14 }}>Preço fixo · um agente ou fluxo · até três falhas · entrega em três dias úteis</p>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginTop: 64 }}>
          {[
            ["01 · Mapear", "Rastrear entradas, memória, ferramentas e limites de permissão usados por um fluxo de agente."],
            ["02 · Verificar", "Executar verificações delimitadas de contexto e acesso no fluxo de homologação e em casos de exemplo."],
            ["03 · Relatar", "Entregar um relatório conciso com evidências, severidade, correções recomendadas e próximos passos priorizados."],
          ].map(([title, body]) => (
            <article key={title} style={{ padding: 24, border: "1px solid #d8ddd8", borderRadius: 10, background: "#fff" }}>
              <h2 style={{ fontSize: 17, margin: "0 0 12px" }}>{title}</h2><p style={{ color: "#53645a", lineHeight: 1.6, margin: 0 }}>{body}</p>
            </article>
          ))}
        </section>

        <section style={{ marginTop: 62, maxWidth: 680 }}>
          <h2 style={{ fontSize: 30, letterSpacing: "-.025em" }}>O que está incluído</h2>
          <ul style={{ color: "#53645a", fontSize: 17, lineHeight: 1.85, paddingLeft: 22 }}>
            <li>Uma conversa inicial de 60 minutos com a pessoa responsável pela parte técnica</li>
            <li>Revisão de um fluxo de agente e até três casos representativos</li>
            <li>Relatório escrito com observações de suporte e correções práticas</li>
            <li>Uma conversa de 30 minutos para apresentar os resultados</li>
          </ul>
          <article style={{ marginTop: 30, padding: 26, border: "1px solid #b8cbbd", borderRadius: 10, background: "#fff" }}>
            <p style={{ margin: "0 0 8px", color: "#286a53", fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>Próximo passo opcional</p>
            <h3 style={{ margin: "0 0 12px", fontSize: 20 }}>Sprint de confiabilidade · R$ 1.900 no total</h3>
            <p style={{ color: "#53645a", lineHeight: 1.6, marginBottom: 0 }}>Inclui o diagnóstico, correções combinadas para até três falhas, testes de regressão e relatório de entrega em até sete dias úteis. Se contratado em até 14 dias, os R$ 750 do diagnóstico são abatidos; após o diagnóstico, restam R$ 1.150.</p>
          </article>
          <article style={{ marginTop: 30, padding: 26, border: "1px solid #b8cbbd", borderRadius: 10, background: "#fff" }}>
            <p style={{ margin: "0 0 8px", color: "#286a53", fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>Amostra fictícia · apenas prévia do formato</p>
            <h3 style={{ margin: "0 0 18px", fontSize: 20 }}>Achado A-01 · Busca ampla de pedidos a partir de um chamado externo</h3>
            <p style={{ color: "#53645a", lineHeight: 1.6 }}><strong>Severidade: Alta.</strong> Neste cenário fictício de agente de suporte, um chamado controlado pelo cliente chega a uma ferramenta de consulta que aceita escopo de cliente ausente. O teste de exemplo retorna registros fora da conta responsável pelo chamado.</p>
            <p style={{ color: "#53645a", lineHeight: 1.6 }}><strong>Formato da evidência:</strong> Caso T-03 · origem da entrada: chamado do cliente · ferramenta: <code>orders.search</code> · escopo observado: ausente · esperado: consulta restrita ao cliente autenticado.</p>
            <p style={{ color: "#53645a", lineHeight: 1.6, marginBottom: 0 }}><strong>Correção sugerida:</strong> vincular a identidade do cliente no servidor, rejeitar escopo ausente e adicionar um caso de regressão para consultas entre contas. O exemplo foi inventado para mostrar o formato do relatório; nenhum sistema de cliente foi testado.</p>
          </article>
          <p style={{ color: "#68776f", lineHeight: 1.65 }}>Esta é uma revisão de engenharia, não uma certificação, parecer jurídico ou garantia de segurança. O acesso fica limitado ao material que você decidir compartilhar; o piloto não precisa de segredos nem de dados pessoais de produção.</p>
        </section>

        <section style={{ marginTop: 54, padding: 30, borderRadius: 12, background: "#e7eee9" }}>
          <h2 style={{ marginTop: 0 }}>Comece por uma conversa curta</h2>
          <p style={{ color: "#53645a", lineHeight: 1.65 }}>Envie uma descrição breve do agente, da ação que ele pode executar e do ponto que você quer revisar. Confirmarei aderência, escopo e forma de pagamento antes do início.</p>
          <a href={`mailto:${email}?subject=${subject}`} style={{ color: "#1f624b", fontWeight: 700 }}>{email}</a>
        </section>
      </div>
    </main>
  );
}
