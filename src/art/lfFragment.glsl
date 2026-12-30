#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;
in vec2 uv;
out vec4 colour;
uniform sampler2DArray plates;
uniform sampler2DArray lettermark;
uniform vec2 fit;
uniform vec2 size;
uniform vec3 focus;
uniform float clock,phone,closing,exposure;
float sm(float a,float b,float v){return smoothstep(a,b,v);}
float at(vec2 p,float n){return texture(plates,vec3(p,n)).r;}
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
void main(){
 vec2 pos=uv*size;vec2 lettering=(uv-.5)*fit+.5;
 float u=uv.x,v=uv.y,ty=v-.5;
 float th=clock+.45;
 float pressure=.32+.68*sm(-.92,.32,cos(th-1.35));
 float cs=cos(th),sn=sin(th),px=mix(1.,.76,phone);
 float phase=th+v*6.4,sy=sin(phase),cy=cos(phase);
 float offY=27.*sy+20.*cos(2.*th+3.*v);
 float rid=pos.y/px;
 float idx=floor(rid/19.);
 float bar=fract(rid/19.);
 float h=cos(idx*.37+th*2.);
 float span=.27+.21*(.5+.5*cos(idx*.695+th))+(mod(idx,3.)<.1?.37:mod(idx,3.)<1.1?.16:0.);
 float band=sm(0.,.06,bar)*(1.-sm(span-.06,span,bar));
 float slit=sm(0.,.055,bar)*(1.-sm(.13,.20,bar));
 float off=th*2.+sin(th+v*3.5)*1.7;
 float ds=(1.+.3*phone)*v;
 float A=sin(2.*th+v*7.),B=cos(3.*th-v*5.);
 float sx=cos(u*5.9+phase);
 float p=(.5+.35*sx+.21*sin(u*4.7-v*6.+off)+.1*A)*(.58+.42*pressure);
 float br=.5+.5*sin(u*8.3-v*1.41-th*2.);
 vec2 delta=(uv-focus.xy)*size;
 float touch=focus.z*(1.-sm(45.,mix(275.,230.,phone),length(delta)));
 float scatter=sm(.28,1.,p);
 float blur=4.25*sm(.36,1.07,p);
 if(closing>.5) blur=mix(4.7,blur,sm(.18,.92,exposure));
 float slot=sm(.32,.82,p);
 float gate=band*slot;
 float dx=(1.3*h+4.*B)*slot*px,dy=.65*h*slot*px;
 float drift=px*(22.*sy-40.*sx);
 vec2 xx=lettering+vec2(drift*.34,offY*.39)*scatter/size;
 float a=mix(at(xx,floor(blur)),at(xx,floor(blur)+1.),fract(blur));
 float sh=at(lettering-vec2(drift*2.5,offY*2.+53.)/size,5.);
 float b=at(lettering+vec2(dx,dy)/size,0.);
 float key=mix(a,b,gate*.81);
 key*=1.-mix(.155,.08,closing)*scatter;
 key*=1.-.61*slit*slot;
 key=mix(key,sh,.051+.10*scatter);
 key=mix(key,at(lettering,0.),mix(mix(.085,.24,closing),1.,touch));
 // One set of moving focus bands for the title and the smaller closing imprint.
 if(closing>.5){
   float coverage=clamp(key*1.045,0.,1.)*mix(.14,1.,sm(.20,.90,exposure));
   colour=vec4(vec3(.080)*coverage,coverage);
   return;
 }
 float mx=u*mix(535.,245.,phone)+149.+61.*cs-14.*sin(2.*th)+ty*34.;
 float my=ds*315.+54.+30.*sn+10.*cos(2.*th)-35.*u;
 float mz=sm(.3,1.,mix(.76,.83,closing)*cy+.44*br+.17*B);

 vec2 markUV=(vec2(mx,my)+.5)/vec2(840.,460.);
 float film=mix(texture(lettermark,vec3(markUV,1.)).r,texture(lettermark,vec3(markUV,0.)).r,.105+.51*mz);
 float mask=sm(0.,.2,v)*(1.-sm(.77,1.,v));
 float extra=texture(lettermark,vec3((vec2(770.-u*415.-22.*cs,ds*336.+61.+14.*sn+40.*u)+.5)/vec2(840.,460.),1.)).r;
 float dim=(film*.84+extra*.48)*(.42+mask*.58)*(1.-touch*.7);
 float grain=13.*(hash(floor(pos))+hash(floor(pos)+211.)-1.)+7.*(hash(floor(pos*.46))-.5);
 float cav=(u-.54)*(u-.54)+ty*ty;
 float dark=3.*sy+2.*B+7.*sx+2.*br;
 float light=221.-82.*dim-16.*cav+dark*.75;
 float val=mix(light,18.,clamp(key*1.047,0.,1.))+grain*(.91-.38*key);
 vec3 gray=vec3(val-.6*dim,val+.9*dim,val-1.-dim*1.4);

 colour=vec4(gray/255.,1.);
}
