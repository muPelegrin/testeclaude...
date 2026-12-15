# Resenha Public House — Landing page

Landing page premium (3D + parallax) do Resenha Public House, Paraguaçu Paulista – SP.

**Stack:** Vite · React 19 · TypeScript · Three.js / React Three Fiber · GSAP + ScrollTrigger · Lenis · CSS modular.

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # produção (dist/)
npm run preview    # servir o build
```

## Estrutura

```
src/
  data/        restaurant.ts (fatos confirmados), content.ts (textos), images.ts (registro de fotos)
  sections/    Hero, Experience, Universe, Japanese, Burger, Table, Reviews, Order, Location, Footer
  components/
    ui/        Button (magnético), Cursor, Navbar, RevealText, ParallaxImg, Marquee, ScrollProgress...
    three/     Stage, Lazy3D, HeroScene, JapaneseScene, BurgerScene, SushiPieces, textures procedurais
  lib/         gsap, scroll (Lenis), device (capacidades), pointer, progress, hours
  hooks/       useGsap, useInView, useMedia
  styles/      base, ui e um CSS por seção
  assets/img/  fotos reais em WebP (acervo público do cardápio do restaurante)
```

## Atualizar conteúdo

- Horários, links, telefone, notas: `src/data/restaurant.ts`
- Textos e categorias: `src/data/content.ts`
- Depoimentos: `ratings.testimonials` em `restaurant.ts` (só com texto verificável e link da fonte; vazio = bloco oculto)
- Fotos do ambiente (cedidas pelo restaurante): `table.ambiente` em `content.ts`

## Desempenho e acessibilidade

- Three.js carregado sob demanda (chunk separado) e render pausado fora da viewport
- DPR e iluminação adaptados ao aparelho (`lib/device.ts`); fallback com foto sem WebGL ou após perda de contexto
- `prefers-reduced-motion`: sem Lenis, pin ou scrub; 3D estático; conteúdo empilhado e legível
- Cursor personalizado só em ponteiro fino; desligado em touch
- Fontes self-hosted (Fontsource), imagens WebP com lazy loading
