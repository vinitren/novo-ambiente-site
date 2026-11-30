# 30/11: topo da placa solar com a escova dupla. O ceu vem da imagem anterior do topo (velho-1500.webp =
# git show 7c0207b:img/servico-placa-solar-1500.webp). Sem IA. Saida: mestre 1600x2000, a original colada pixel a pixel na base.
from PIL import Image, ImageFilter
import numpy as np, sys
IMG='C:/Users/Lenovo/novo-ambiente-site/img/'
orig=Image.open(IMG+'solar-galpao-1600.webp').convert('RGB')   # 1600x900, original deles
velho=Image.open('velho-1500.webp').convert('RGB')
W,H=1600,2000; F=H-900
O=np.asarray(orig).astype(float)
# ceu: faixa limpa do topo antigo (0..760), esticada pro tamanho do preenchimento
ceu=np.asarray(velho.crop((0,0,1500,760)).resize((W,F),Image.LANCZOS)).astype(float)
# cor: casa a base do ceu com a cor do topo da original (media por coluna, suavizada)
# cor do ceu LIMPO no topo da original, por coluna: sem nuvem (clara) e sem a cabeca (escura)
top=O[0:30]; lum=top.mean(2)
limpo=(top[:,:,2]>235)&(lum<175)&(lum>120)
alvo=np.full((W,3),np.nan)
for xx in range(W):
    if limpo[:,xx].sum()>=5: alvo[xx]=top[limpo[:,xx],xx].mean(0)
ok=~np.isnan(alvo[:,0])
for c in range(3): alvo[:,c]=np.interp(np.arange(W),np.arange(W)[ok],alvo[ok,c])
base=ceu[F-40:F].mean(0)
dif=alvo-base
k=301; ker=np.ones(k)/k
dif=np.stack([np.convolve(np.pad(dif[:,c],(k//2,k//2),mode='edge'),ker,'valid') for c in range(3)],1)
w=np.linspace(0,1,F)[:,None,None]**1.5     # correcao cresce de cima pra baixo
ceu=ceu+dif[None]*w
# costura: ultimas S linhas do ceu vao pro espelho do topo da original
S=110
lin=np.repeat(O[0:3].mean(0)[None],S,0)      # a cor da 1a linha estendida (so na coluna da cabeca)
esp=O[0:S][::-1]                              # espelho da faixa de cima (nuvens cortadas na borda)
x=np.arange(W); m=np.clip((np.abs(x-1185)-140)/40,0,1)[None,:,None]   # 0 na cabeca (x~1045-1325), 1 fora
esp=esp*m+lin*(1-m)
a=np.linspace(0,1,S)[:,None,None]**2
ceu[F-S:]=ceu[F-S:]*(1-a)+esp*a
# grao leve pra nao ficar liso
rng=np.random.default_rng(7); ceu+=rng.normal(0,1.2,ceu.shape)
tela=np.zeros((H,W,3)); tela[:F]=ceu; tela[F:]=O   # original colada pixel a pixel
out=Image.fromarray(np.clip(tela,0,255).round().astype(np.uint8))
out.save('mestre-1600x2000.png')
# confere que a original ficou intacta
assert (np.asarray(out)[F:].astype(int)==np.asarray(orig).astype(int)).all()
out.resize((800,1000),Image.LANCZOS).save('previa.jpg',quality=88)
out.crop((0,700,1600,1300)).save('costura.jpg',quality=90)
print('ok')
