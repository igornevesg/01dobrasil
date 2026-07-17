import Link from 'next/link';

export default function Footer(){
  return <footer>
    <Link className="footerLogo" href="/" aria-label="01 do Brasil - início">
      <img src="/images/logo-01-do-brasil.png" alt="01 do Brasil"/>
    </Link>

    <div>
      <h3>CENTRAL DE ATENDIMENTO</h3>
      <p>Segunda a Sábado de 10 às 19h</p>
      <p>(38) 98423-9405</p>
      <p>01dobrasilimports@gmail.com</p>
      <a href="https://wa.me/5538984239405">Atendimento via WhatsApp</a>
    </div>

    <div>
      <h3>LINKS ÚTEIS</h3>
      <Link href="/politica-de-privacidade">Política de Privacidade</Link>
      <Link href="/trocas-e-devolucoes">Trocas e Devoluções</Link>
      <Link href="/rastrear-pedido">Rastrear Pedido</Link>
    </div>

    <div>
      <h3>COMPRA PELO WHATSAPP</h3>
      <p>Monte seu carrinho e envie o pedido. Nenhuma transação financeira acontece neste site.</p>
    </div>

    <div className="copyright">© 01 do Brasil - Todos os Direitos Reservados</div>
  </footer>;
}
