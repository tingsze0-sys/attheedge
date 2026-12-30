#version 300 es
out vec2 uv;
void main(){
 vec2 st=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(st*2.-1.,0.,1.);
 uv=vec2(st.x,1.-st.y);
}

