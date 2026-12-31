import{aF as Vt,aG as Ur,aq as Xt,a2 as Ba,h as Ze,aH as Nr,aI as it,aJ as qe,N as St,aK as Ai,M as Yt,aL as Ir,aM as Ga,aN as bi,W as zt,aO as at,L as cn,H as Kt,r as Tt,ab as Rt,aP as Mn,V as ye,aQ as yr,aR as Ha,e as Lt,l as nn,aS as tn,aT as ii,t as ft,ae as Ft,am as Vn,aa as Ci,aU as Fr,aV as Or,aW as gn,aX as Br,aY as Gr,aZ as Hr,a_ as Vr,a$ as Wr,b0 as kr,b1 as zr,b2 as Xr,b3 as qr,b4 as Yr,b5 as Kr,b6 as $r,b7 as Zr,b8 as Qr,b9 as Jr,ba as jr,o as ai,ad as Va,bb as eo,bc as Pi,bd as Yn,be as Dt,bf as to,bg as no,bh as Wa,bi as io,bj as ka,bk as ao,bl as za,bm as ro,bn as oo,bo as so,c as Et,B as an,i as yn,av as Pn,bp as lo,bq as Sn,br as fn,a5 as Tn,bs as Wt,bt as un,bu as Xa,a6 as rn,F as kt,bv as co,O as fo,bw as Zt,bx as dn,by as $e,bz as uo,A as wn,bA as po,bB as Kn,bC as Qt,bD as ho,ac as mo,bE as ri,bF as pn,bG as on,bH as qa,ap as sn,bI as We,bJ as Ya,bK as Ka,bL as $a,bM as Za,bN as Fn,bO as Qa,bP as Ja,bQ as _o,bR as go,bS as vo,bT as So,bU as Eo,bV as xo,bW as Mo,bX as To,bY as wi,bZ as Ro,b_ as Ln,b$ as Ao,c0 as Li,c1 as Di,U as Ui,c2 as bo,c3 as Ni,c4 as Co,P as ln,c5 as ja,c6 as er,J as tr,c7 as Po,c8 as wo,c9 as Lo,ca as Do,cb as nr,cc as Uo,cd as No,ag as Io,ce as $n,cf as Zn,cg as Qn,ch as Jn,ci as Ii,cj as yi,ck as Fi,cl as Oi,cm as Bi,cn as Gi,co as Hi,cp as Vi,cq as Wi,cr as oi,cs as ki,ct as zi,cu as Xi,cv as qi,cw as Yi,cx as Ki,cy as $i,cz as Zi,cA as Qi,cB as Ji,cC as ji,cD as ea,cE as ta,cF as na,cG as ia,cH as aa,cI as ra,cJ as oa,cK as sa,cL as la,cM as si,cN as ca,cO as ir,cP as fa,cQ as ar,cR as yo,cS as Fo,cT as ua,cU as Mt,cV as Oo,cW as rr,au as or,cX as sr,at as lr,cY as cr,cZ as fr,c_ as ur,c$ as Dn,d0 as Un,d1 as Bo,d2 as Go,d3 as Ho,d4 as Vo,af as Wo,w as ko,d5 as zo,d6 as Xo,d7 as qo,p as da,n as li,a1 as Yo,C as Nn,ao as pa,u as ci,b as Gt,aj as Ko,a as $o,s as Zo,g as fi,f as ui,G as Qo,d8 as Jo,$ as jo,S as ha,E as ma,v as On,al as dr,k as es}from"./index-CPCOTa0k.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pr(){let e=null,n=!1,t=null,i=null;function r(o,f){i=e.requestAnimationFrame(r),t(o,f)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function ts(e){const n=new WeakMap;function t(m,b){const T=m.array,w=m.usage,_=T.byteLength,A=e.createBuffer();e.bindBuffer(b,A),e.bufferData(b,T,w),m.onUploadCallback();let E;if(T instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&T instanceof Float16Array)E=e.HALF_FLOAT;else if(T instanceof Uint16Array)E=e.UNSIGNED_SHORT;else if(T instanceof Int16Array)E=e.SHORT;else if(T instanceof Uint32Array)E=e.UNSIGNED_INT;else if(T instanceof Int32Array)E=e.INT;else if(T instanceof Int8Array)E=e.BYTE;else if(T instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(T instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+T);return{buffer:A,type:E,bytesPerElement:T.BYTES_PER_ELEMENT,version:m.version,size:_}}function i(m,b,T){const w=b.array,_=b.updateRanges;if(e.bindBuffer(T,m),_.length===0)e.bufferSubData(T,0,w);else{_.sort(r);let A=0;for(let E=1;E<_.length;E++){const y=_[A],p=_[E];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++A,_[A]=p)}_.length=A+1;for(let E=0,y=_.length;E<y;E++){const p=_[E];e.bufferSubData(T,p.start*w.BYTES_PER_ELEMENT,w,p.start,p.count)}b.clearUpdateRanges()}b.onUploadCallback()}function r(m,b){return m.start-b.start}function o(m){return m.isInterleavedBufferAttribute&&(m=m.data),n.get(m)}function f(m){m.isInterleavedBufferAttribute&&(m=m.data);const b=n.get(m);b&&(e.deleteBuffer(b.buffer),n.delete(m))}function M(m,b){if(m.isInterleavedBufferAttribute&&(m=m.data),m.isGLBufferAttribute){const w=n.get(m);(!w||w.version<m.version)&&n.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}const T=n.get(m);if(T===void 0)n.set(m,t(m,b));else if(T.version<m.version){if(T.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(T.buffer,m,b),T.version=m.version}}return{get:o,remove:f,update:M}}var ns=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,is=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,as=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,os=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ss=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ls=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,cs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fs=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,us=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ds=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ps=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hs=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ms=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_s=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gs=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,vs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ss=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Es=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ms=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ts=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,As=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bs=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Cs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ps=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ws=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ls=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ds="gl_FragColor = linearToOutputTexel( gl_FragColor );",Us=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ns=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Is=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ys=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Os=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ws=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ks=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xs=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qs=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ys=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ks=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$s=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qs=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Js=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,js=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,el=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,il=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,al=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ol=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ll=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ul=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ml=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_l=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gl=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,El=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ml=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rl=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Al=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ll=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Dl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ul=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Il=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ol=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Bl=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wl=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zl=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ql=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kl=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$l=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zl=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ql=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ec=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nc=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ic=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ac=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lc=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,fc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_c=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sc=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ec=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xc=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mc=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tc=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rc=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ac=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bc=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cc=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wc=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dc=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nc=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ic=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ie={alphahash_fragment:ns,alphahash_pars_fragment:is,alphamap_fragment:as,alphamap_pars_fragment:rs,alphatest_fragment:os,alphatest_pars_fragment:ss,aomap_fragment:ls,aomap_pars_fragment:cs,batching_pars_vertex:fs,batching_vertex:us,begin_vertex:ds,beginnormal_vertex:ps,bsdfs:hs,iridescence_fragment:ms,bumpmap_pars_fragment:_s,clipping_planes_fragment:gs,clipping_planes_pars_fragment:vs,clipping_planes_pars_vertex:Ss,clipping_planes_vertex:Es,color_fragment:xs,color_pars_fragment:Ms,color_pars_vertex:Ts,color_vertex:Rs,common:As,defaultnormal_vertex:bs,displacementmap_pars_vertex:Cs,displacementmap_vertex:Ps,emissivemap_fragment:ws,emissivemap_pars_fragment:Ls,colorspace_fragment:Ds,colorspace_pars_fragment:Us,envmap_fragment:Ns,envmap_common_pars_fragment:Is,envmap_pars_fragment:ys,envmap_pars_vertex:Fs,envmap_physical_pars_fragment:Ys,envmap_vertex:Os,fog_vertex:Bs,fog_pars_vertex:Gs,fog_fragment:Hs,fog_pars_fragment:Vs,gradientmap_pars_fragment:Ws,lightmap_pars_fragment:ks,lights_lambert_fragment:zs,lights_lambert_pars_fragment:Xs,lights_pars_begin:qs,lights_toon_fragment:Ks,lights_toon_pars_fragment:$s,lights_phong_fragment:Zs,lights_phong_pars_fragment:Qs,lights_physical_fragment:Js,lights_physical_pars_fragment:js,lights_fragment_begin:el,lights_fragment_maps:tl,lights_fragment_end:nl,lightprobes_pars_fragment:il,logdepthbuf_fragment:al,logdepthbuf_pars_fragment:rl,logdepthbuf_pars_vertex:ol,logdepthbuf_vertex:sl,map_fragment:ll,map_pars_fragment:cl,map_particle_fragment:fl,map_particle_pars_fragment:ul,metalnessmap_fragment:dl,metalnessmap_pars_fragment:pl,morphinstance_vertex:hl,morphcolor_vertex:ml,morphnormal_vertex:_l,morphtarget_pars_vertex:gl,morphtarget_vertex:vl,normal_fragment_begin:Sl,normal_fragment_maps:El,normal_pars_fragment:xl,normal_pars_vertex:Ml,normal_vertex:Tl,normalmap_pars_fragment:Rl,clearcoat_normal_fragment_begin:Al,clearcoat_normal_fragment_maps:bl,clearcoat_pars_fragment:Cl,iridescence_pars_fragment:Pl,opaque_fragment:wl,packing:Ll,premultiplied_alpha_fragment:Dl,project_vertex:Ul,dithering_fragment:Nl,dithering_pars_fragment:Il,roughnessmap_fragment:yl,roughnessmap_pars_fragment:Fl,shadowmap_pars_fragment:Ol,shadowmap_pars_vertex:Bl,shadowmap_vertex:Gl,shadowmask_pars_fragment:Hl,skinbase_vertex:Vl,skinning_pars_vertex:Wl,skinning_vertex:kl,skinnormal_vertex:zl,specularmap_fragment:Xl,specularmap_pars_fragment:ql,tonemapping_fragment:Yl,tonemapping_pars_fragment:Kl,transmission_fragment:$l,transmission_pars_fragment:Zl,uv_pars_fragment:Ql,uv_pars_vertex:Jl,uv_vertex:jl,worldpos_vertex:ec,background_vert:tc,background_frag:nc,backgroundCube_vert:ic,backgroundCube_frag:ac,cube_vert:rc,cube_frag:oc,depth_vert:sc,depth_frag:lc,distance_vert:cc,distance_frag:fc,equirect_vert:uc,equirect_frag:dc,linedashed_vert:pc,linedashed_frag:hc,meshbasic_vert:mc,meshbasic_frag:_c,meshlambert_vert:gc,meshlambert_frag:vc,meshmatcap_vert:Sc,meshmatcap_frag:Ec,meshnormal_vert:xc,meshnormal_frag:Mc,meshphong_vert:Tc,meshphong_frag:Rc,meshphysical_vert:Ac,meshphysical_frag:bc,meshtoon_vert:Cc,meshtoon_frag:Pc,points_vert:wc,points_frag:Lc,shadow_vert:Dc,shadow_frag:Uc,sprite_vert:Nc,sprite_frag:Ic};class Wn extends zt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new Ha(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Lt(5,5,5),o=new nn({name:"CubemapFromEquirect",uniforms:ii(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rt,blending:tn});o.uniforms.tEquirect.value=t;const f=new ft(r,o),M=t.minFilter;return t.minFilter===cn&&(t.minFilter=Ft),new Vn(1,10,this).update(n,f),t.minFilter=M,f.geometry.dispose(),f.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const o=n.getRenderTarget();for(let f=0;f<6;f++)n.setRenderTarget(this,f),n.clear(t,i,r);n.setRenderTarget(o)}}class hr{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new Vn(1,10,null),this._boxMesh=new ft(new Lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===pn||n.mapping===on?(this._cubemapMaterial===null&&(this._cubemapMaterial=ga(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_a(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=n,o.activeMipmapLevel=t;const f=n.width>>t;n.viewport.set(0,0,f,f),o.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ga(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_a(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Bn(e,n,t){return new Wn(e,{minFilter:cn,generateMipmaps:n,type:Kt,colorSpace:tr,depthBuffer:t})}function hn(e,n,t){return new nn({name:e,uniforms:n,vertexShader:Ie.cube_vert,fragmentShader:t,side:Rt,blending:tn,depthTest:!1,depthWrite:!1})}function _a(e){return hn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ga(e){return hn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const yc=256,va=256,Fc=512;class Oc{constructor(n){this._cubeMapGenerator=new hr(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,f=Math.min(Math.max(ri(6/o),16),yc),M=Math.min(2*f,va),m=2/M,b=2/f,T=Math.max(Math.sqrt(Math.max(o*o-b*b/3-m*m/6,0)),.25*b);i!==null&&i.width!==f&&(i.dispose(),i=null),i===null&&(i=Bn(f,!1,!1),i.texture.minFilter=Ft);const w=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Bc());const _=this._blurMaterial.uniforms;return _.envMap.value=w.texture,_.falloff.value=-.5/(T*T),_.level.value=Math.log2(w.width/M),_.sourceSize.value=M,_.radius.value=f>16?Math.ceil(4*T/m):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,r=n.mapping===pn||n.mapping===on?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max(ri(r),va),Fc);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bn(o,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function Bc(){return hn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const de={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ht={basic:{uniforms:Mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Mt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Mt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Mt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Mt([de.points,de.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Mt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Mt([de.common,de.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Mt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Mt([de.sprite,de.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Mt([de.common,de.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Mt([de.lights,de.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ht.physical={uniforms:Mt([Ht.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const bn={r:0,b:0,g:0},Gc=new Yt,mr=new We;mr.set(-1,0,0,0,1,0,0,0,1);function Hc(e,n,t,i,r,o){const f=new Ze(0);let M=r===!0?0:1,m,b,T=null,w=0,_=null,A=new WeakMap,E=null;function y(N){let s=N.isScene===!0?N.background:null;if(s&&s.isTexture){const a=s.mapping;(a===pn||a===on||a===Dn||a===Un)&&N.backgroundBlurriness>0&&s.isPMREMTexture===!1?s=p(N):s=n.get(s)}return s}function p(N){const s=N.background;let a=A.get(N);a===void 0&&(a={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){a.texture.removeEventListener("dispose",a.onTextureDispose),a.texture=null,a.renderTarget.dispose(),a.renderTarget=null}},A.set(N,a));const d=N.backgroundBlurriness;if(a.texture!==s||a.version!==s.pmremVersion||a.blurriness!==d){const C=s.image;if(!(C&&(s.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;E===null&&(E=new Oc(e)),a.renderTarget=E.fromTexture(s,d,a.renderTarget),a.texture!==s&&(a.texture!==null&&a.texture.removeEventListener("dispose",a.onTextureDispose),s.addEventListener("dispose",a.onTextureDispose),a.texture=s),a.version=s.pmremVersion,a.blurriness=d}return a.renderTarget.texture}function u(N){let s=!1;const a=y(N);a===null?F(f,M):a&&a.isColor&&(F(a,1),s=!0);const d=e.xr.getEnvironmentBlendMode();d==="additive"?t.buffers.color.setClear(0,0,0,1,o):d==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||s)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(N,s){const a=y(s);a&&a.isCubeTexture?(b===void 0&&(b=new ft(new Lt(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ii(Ht.backgroundCube.uniforms),vertexShader:Ht.backgroundCube.vertexShader,fragmentShader:Ht.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),b.geometry.deleteAttribute("uv"),b.onBeforeRender=function(d,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(b.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(b)),b.material.uniforms.envMap.value=a,b.material.uniforms.backgroundBlurriness.value=s.backgroundBlurriness,b.material.uniforms.backgroundIntensity.value=s.backgroundIntensity,b.material.uniforms.backgroundRotation.value.setFromMatrix4(Gc.makeRotationFromEuler(s.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&b.material.uniforms.backgroundRotation.value.premultiply(mr),b.material.toneMapped=at.getTransfer(a.colorSpace)!==$e,(T!==a||w!==a.version||_!==e.toneMapping)&&(b.material.needsUpdate=!0,T=a,w=a.version,_=e.toneMapping),b.layers.enableAll(),N.unshift(b,b.geometry,b.material,0,0,null)):a&&a.isTexture&&(m===void 0&&(m=new ft(new ln(2,2),new nn({name:"BackgroundMaterial",uniforms:ii(Ht.background.uniforms),vertexShader:Ht.background.vertexShader,fragmentShader:Ht.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(m)),m.material.uniforms.t2D.value=a,m.material.uniforms.backgroundIntensity.value=s.backgroundIntensity,m.material.toneMapped=at.getTransfer(a.colorSpace)!==$e,a.matrixAutoUpdate===!0&&a.updateMatrix(),m.material.uniforms.uvTransform.value.copy(a.matrix),(T!==a||w!==a.version||_!==e.toneMapping)&&(m.material.needsUpdate=!0,T=a,w=a.version,_=e.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function F(N,s){N.getRGB(bn,ja(e)),t.buffers.color.setClear(bn.r,bn.g,bn.b,s,o)}function L(){b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),A=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return f},setClearColor:function(N,s=1){f.set(N),M=s,F(f,M)},getClearAlpha:function(){return M},setClearAlpha:function(N){M=N,F(f,M)},render:u,addToRenderList:S,dispose:L}}function Vc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=_(null);let o=r,f=!1;function M(R,I,g,U,k){let V=!1;const G=w(R,U,g,I);o!==G&&(o=G,b(o.object)),V=A(R,U,g,k),V&&E(R,U,g,k),k!==null&&n.update(k,e.ELEMENT_ARRAY_BUFFER),(V||f)&&(f=!1,L(R,I,g,U),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(k).buffer))}function m(){return e.createVertexArray()}function b(R){return e.bindVertexArray(R)}function T(R){return e.deleteVertexArray(R)}function w(R,I,g,U){const k=U.wireframe===!0;let V=i[I.id];V===void 0&&(V={},i[I.id]=V);const G=R.isInstancedMesh===!0?R.id:0;let Z=V[G];Z===void 0&&(Z={},V[G]=Z);let Y=Z[g.id];Y===void 0&&(Y={},Z[g.id]=Y);let ee=Y[k];return ee===void 0&&(ee=_(m()),Y[k]=ee),ee}function _(R){const I=[],g=[],U=[];for(let k=0;k<t;k++)I[k]=0,g[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:g,attributeDivisors:U,object:R,attributes:{},index:null}}function A(R,I,g,U){const k=o.attributes,V=I.attributes;let G=0;const Z=g.getAttributes();for(const Y in Z)if(Z[Y].location>=0){const _e=k[Y];let xe=V[Y];if(xe===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(xe=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(xe=R.instanceColor)),_e===void 0||_e.attribute!==xe||xe&&_e.data!==xe.data)return!0;G++}return o.attributesNum!==G||o.index!==U}function E(R,I,g,U){const k={},V=I.attributes;let G=0;const Z=g.getAttributes();for(const Y in Z)if(Z[Y].location>=0){let _e=V[Y];_e===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(_e=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(_e=R.instanceColor));const xe={};xe.attribute=_e,_e&&_e.data&&(xe.data=_e.data),k[Y]=xe,G++}o.attributes=k,o.attributesNum=G,o.index=U}function y(){const R=o.newAttributes;for(let I=0,g=R.length;I<g;I++)R[I]=0}function p(R){u(R,0)}function u(R,I){const g=o.newAttributes,U=o.enabledAttributes,k=o.attributeDivisors;g[R]=1,U[R]===0&&(e.enableVertexAttribArray(R),U[R]=1),k[R]!==I&&(e.vertexAttribDivisor(R,I),k[R]=I)}function S(){const R=o.newAttributes,I=o.enabledAttributes;for(let g=0,U=I.length;g<U;g++)I[g]!==R[g]&&(e.disableVertexAttribArray(g),I[g]=0)}function F(R,I,g,U,k,V,G){G===!0?e.vertexAttribIPointer(R,I,g,k,V):e.vertexAttribPointer(R,I,g,U,k,V)}function L(R,I,g,U){y();const k=U.attributes,V=g.getAttributes(),G=I.defaultAttributeValues;for(const Z in V){const Y=V[Z];if(Y.location>=0){let ee=k[Z];if(ee===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor)),ee!==void 0){const _e=ee.normalized,xe=ee.itemSize,Fe=n.get(ee);if(Fe===void 0)continue;const K=Fe.buffer,ce=Fe.type,ge=Fe.bytesPerElement,Ae=ce===e.INT||ce===e.UNSIGNED_INT||ee.gpuType===nr;if(ee.isInterleavedBufferAttribute){const he=ee.data,Oe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ht=ee.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ce=0;Ce<Y.locationSize;Ce++)u(Y.location+Ce,he.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<Y.locationSize;Ce++)p(Y.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Ce=0;Ce<Y.locationSize;Ce++)F(Y.location+Ce,xe/Y.locationSize,ce,_e,Oe*ge,(ht+xe/Y.locationSize*Ce)*ge,Ae)}else{if(ee.isInstancedBufferAttribute){for(let he=0;he<Y.locationSize;he++)u(Y.location+he,ee.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<Y.locationSize;he++)p(Y.location+he);e.bindBuffer(e.ARRAY_BUFFER,K);for(let he=0;he<Y.locationSize;he++)F(Y.location+he,xe/Y.locationSize,ce,_e,xe*ge,xe/Y.locationSize*he*ge,Ae)}}else if(G!==void 0){const _e=G[Z];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(Y.location,_e);break;case 3:e.vertexAttrib3fv(Y.location,_e);break;case 4:e.vertexAttrib4fv(Y.location,_e);break;default:e.vertexAttrib1fv(Y.location,_e)}}}}S()}function N(){C();for(const R in i){const I=i[R];for(const g in I){const U=I[g];for(const k in U){const V=U[k];for(const G in V)T(V[G].object),delete V[G];delete U[k]}}delete i[R]}}function s(R){if(i[R.id]===void 0)return;const I=i[R.id];for(const g in I){const U=I[g];for(const k in U){const V=U[k];for(const G in V)T(V[G].object),delete V[G];delete U[k]}}delete i[R.id]}function a(R){for(const I in i){const g=i[I];for(const U in g){const k=g[U];if(k[R.id]===void 0)continue;const V=k[R.id];for(const G in V)T(V[G].object),delete V[G];delete k[R.id]}}}function d(R){for(const I in i){const g=i[I],U=R.isInstancedMesh===!0?R.id:0,k=g[U];if(k!==void 0){for(const V in k){const G=k[V];for(const Z in G)T(G[Z].object),delete G[Z];delete k[V]}delete g[U],Object.keys(g).length===0&&delete i[I]}}}function C(){v(),f=!0,o!==r&&(o=r,b(o.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:M,reset:C,resetDefaultState:v,dispose:N,releaseStatesOfGeometry:s,releaseStatesOfObject:d,releaseStatesOfProgram:a,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function Wc(e,n,t){let i;function r(m){i=m}function o(m,b){e.drawArrays(i,m,b),t.update(b,i,1)}function f(m,b,T){T!==0&&(e.drawArraysInstanced(i,m,b,T),t.update(b,i,T))}function M(m,b,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,m,0,b,0,T);let _=0;for(let A=0;A<T;A++)_+=b[A];t.update(_,i,1)}this.setMode=r,this.render=o,this.renderInstances=f,this.renderMultiDraw=M}function kc(e,n,t,i){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const a=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function f(a){return!(a!==Qt&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function M(a){const d=a===Kt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(a!==Vt&&a!==Wt&&!d&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function m(a){if(a==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";a="mediump"}return a==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let b=t.precision!==void 0?t.precision:"highp";const T=m(b);T!==b&&(qe("WebGLRenderer:",b,"not supported, using",T,"instead."),b=T);const w=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&w===!1;t.reversedDepthBuffer===!0&&w===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&w===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const A=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),F=e.getParameter(e.MAX_VARYING_VECTORS),L=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),N=e.getParameter(e.MAX_SAMPLES),s=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:M,precision:b,logarithmicDepthBuffer:_,reversedDepthBuffer:w,maxTextures:A,maxVertexTextures:E,maxTextureSize:y,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:S,maxVaryings:F,maxFragmentUniforms:L,maxSamples:N,samples:s}}function zc(e){const n=this;let t=null,i=0,r=!1,o=!1;const f=new Ya,M=new We,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(w,_){const A=w.length!==0||_||i!==0||r;return r=_,i=w.length,A},this.beginShadows=function(){o=!0,T(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(w,_){t=T(w,_,0)},this.setState=function(w,_,A){const E=w.clippingPlanes,y=w.clipIntersection,p=w.clipShadows,u=e.get(w);if(!r||E===null||E.length===0||o&&!p)o?T(null):b();else{const S=o?0:i,F=S*4;let L=u.clippingState||null;m.value=L,L=T(E,_,F,A);for(let N=0;N!==F;++N)L[N]=t[N];u.clippingState=L,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function b(){m.value!==t&&(m.value=t,m.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function T(w,_,A,E){const y=w!==null?w.length:0;let p=null;if(y!==0){if(p=m.value,E!==!0||p===null){const u=A+y*4,S=_.matrixWorldInverse;M.getNormalMatrix(S),(p===null||p.length<u)&&(p=new Float32Array(u));for(let F=0,L=A;F!==y;++F,L+=4)f.copy(w[F]).applyMatrix4(S,M),f.normal.toArray(p,L),p[L+3]=f.constant}m.value=p,m.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,p}}const Sa=256,Xc=3,qc=20,_r=256,gr=16,Yc=3,Kc=new ye,$c=new Ze;class Gn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hr(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,o={}){const{size:f=256,position:M=Kc}=o,m=this._renderer;this._setSize(f);const b=this._allocateTarget(),T=this._getSourceTarget(!0);t>0&&(T.texture.mipmapsAutoUpdate=!1);const w=m.autoClear,_=m.autoClearColor,A=m.autoClearDepth,E=m.autoClearStencil,y=n.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,y===null&&(n.background=m.getClearColor($c));const p=new Vn(i,r,T);return p.position.copy(M),p.update(m,n),m.autoClear=w,m.autoClearColor=_,m.autoClearDepth=A,m.autoClearStencil=E,n.background=y,t>0&&(T.texture.mipmapsAutoUpdate=!0,this._blur(b,t)),this._applyPMREM(b),b}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Sa,ri(n))}_fromTexture(n,t){n.mapping===pn||n.mapping===on?this._setSize(n.image.length===0?Sa:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Bn(n,!1,!1),i=Math.log2(n)-Xc;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bn(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Zc(),this._integrationMaterial=Qc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/gr);for(let f=0;f<=i;f++){const M=Gn.lodToRoughness(f,i);if(f>i-Yc)o.roughness.value=M,this._cubeMapGenerator.render(n,f,this._integrationMaterial);else{const m=M>0?Math.log2(t)+.5*Math.log2(6/(_r*Math.pow(M,4)))+.5:0;r.roughness.value=M,r.lodBias.value=m,this._cubeMapGenerator.render(n,f,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Jc());const i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(n,0,i),r.envMap.value=n.texture,this._cubeMapGenerator.render(o,0,i)}}function Zc(){return hn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_r}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qc(){return hn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gr}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jc(){return hn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jc(e){let n=new WeakMap,t=new WeakMap,i=null;function r(_,A=!1){return _==null?null:A?f(_):o(_)}function o(_){if(_&&_.isTexture){const A=_.mapping;if(A===Dn||A===Un)if(n.has(_)){const E=n.get(_).texture;return M(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const y=new Wn(E.height);return y.fromEquirectangularTexture(e,_),n.set(_,y),_.addEventListener("dispose",b),M(y.texture,_.mapping)}else return null}}return _}function f(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const A=_.mapping,E=A===Dn||A===Un,y=A===pn||A===on;if(E||y){let p=t.get(_);const u=p!==void 0?p.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==u)return i===null&&(i=new Gn(e)),p=E?i.fromEquirectangular(_,p):i.fromCubemap(_,p),p.texture.pmremVersion=_.pmremVersion,t.set(_,p),p.texture;if(p!==void 0)return p.texture;{const S=_.image;return E&&S&&S.height>0||y&&S&&m(S)?(i===null&&(i=new Gn(e)),p=E?i.fromEquirectangular(_):i.fromCubemap(_),p.texture.pmremVersion=_.pmremVersion,t.set(_,p),_.addEventListener("dispose",T),p.texture):null}}}return _}function M(_,A){return A===Dn?_.mapping=pn:A===Un&&(_.mapping=on),_}function m(_){let A=0;const E=6;for(let y=0;y<E;y++)_[y]!==void 0&&A++;return A===E}function b(_){const A=_.target;A.removeEventListener("dispose",b);const E=n.get(A);E!==void 0&&(n.delete(A),E.dispose())}function T(_){const A=_.target;A.removeEventListener("dispose",T);const E=t.get(A);E!==void 0&&(t.delete(A),E.dispose())}function w(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:w}}function ef(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&qa("WebGLRenderer: "+i+" extension not supported."),r}}}function tf(e,n,t,i){const r={},o=new WeakMap,f=new FinalizationRegistry(E=>delete r[E]);function M(E){m(E.target)}function m(E){E.index!==null&&n.remove(E.index);for(const p in E.attributes)n.remove(E.attributes[p]);E.removeEventListener("dispose",M),delete r[E.id],f.unregister(E);const y=o.get(E);y&&(n.remove(y),o.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function b(E,y){return r[y.id]!==void 0||(y.addEventListener("dispose",M),r[y.id]=new WeakRef(y),f.register(y,y.id,y),t.memory.geometries++),y}function T(E){const y=E.attributes;for(const p in y)n.update(y[p],e.ARRAY_BUFFER)}function w(E){const y=E.index,p=E.attributes.position;let u=0;if(p===void 0)return;const S=y!==null?y.count:p.count-1,F=p.count>=65535?yo:Fo,L=new F(Math.ceil(S/3)*6,1),N=L.array;if(y!==null){const a=y.array;u=y.version;for(let d=0,C=0;d<S;d+=3){const v=a[d+0],R=a[d+1],I=a[d+2];N[C++]=v,N[C++]=R,N[C++]=R,N[C++]=I,N[C++]=I,N[C++]=v}}else{u=p.version;for(let a=0,d=0;a<S;a+=3){const C=a+0,v=a+1,R=a+2;N[d++]=C,N[d++]=v,N[d++]=v,N[d++]=R,N[d++]=R,N[d++]=C}}L.version=u;const s=o.get(E);s&&n.remove(s),o.set(E,L)}function _(E){const y=o.get(E);if(y){const p=E.index;p!==null&&y.version<p.version&&w(E)}else w(E);return o.get(E)}function A(){for(const E in r){const y=r[E].deref();y!==void 0&&m(y)}}return{get:b,update:T,getWireframeAttribute:_,dispose:A}}function nf(e,n,t){let i;function r(w){i=w}let o,f;function M(w){o=w.type,f=w.bytesPerElement}function m(w,_){e.drawElements(i,_,o,w*f),t.update(_,i,1)}function b(w,_,A){A!==0&&(e.drawElementsInstanced(i,_,o,w*f,A),t.update(_,i,A))}function T(w,_,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,o,w,0,A);let y=0;for(let p=0;p<A;p++)y+=_[p];t.update(y,i,1)}this.setMode=r,this.setIndex=M,this.render=m,this.renderInstances=b,this.renderMultiDraw=T}function af(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,f,M){switch(t.calls++,f){case e.TRIANGLES:t.triangles+=M*(o/3);break;case e.LINES:t.lines+=M*(o/2);break;case e.LINE_STRIP:t.lines+=M*(o-1);break;case e.LINE_LOOP:t.lines+=M*o;break;case e.POINTS:t.points+=M*o;break;default:it("WebGLInfo: Unknown draw mode:",f);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rf(e,n,t){const i=new WeakMap,r=new St;function o(f,M,m){const b=f.morphTargetInfluences,T=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,w=T!==void 0?T.length:0;let _=i.get(M);if(_===void 0||_.count!==w){let C=function(){a.dispose(),i.delete(M),M.removeEventListener("dispose",C)};_!==void 0&&_.texture.dispose();const A=M.morphAttributes.position!==void 0,E=M.morphAttributes.normal!==void 0,y=M.morphAttributes.color!==void 0,p=M.morphAttributes.position||[],u=M.morphAttributes.normal||[],S=M.morphAttributes.color||[];let F=0;A===!0&&(F=1),E===!0&&(F=2),y===!0&&(F=3);let L=M.attributes.position.count*F,N=1;L>n.maxTextureSize&&(N=Math.ceil(L/n.maxTextureSize),L=n.maxTextureSize);const s=new Float32Array(L*N*4*w),a=new ir(s,L,N,w);a.type=Wt,a.needsUpdate=!0;const d=F*4;for(let v=0;v<w;v++){const R=p[v],I=u[v],g=S[v],U=L*N*4*v;for(let k=0;k<R.count;k++){const V=k*d;A===!0&&(r.fromBufferAttribute(R,k),s[U+V+0]=r.x,s[U+V+1]=r.y,s[U+V+2]=r.z,s[U+V+3]=0),E===!0&&(r.fromBufferAttribute(I,k),s[U+V+4]=r.x,s[U+V+5]=r.y,s[U+V+6]=r.z,s[U+V+7]=0),y===!0&&(r.fromBufferAttribute(g,k),s[U+V+8]=r.x,s[U+V+9]=r.y,s[U+V+10]=r.z,s[U+V+11]=g.itemSize===4?r.w:1)}}_={count:w,texture:a,size:new Et(L,N)},i.set(M,_),M.addEventListener("dispose",C)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(e,"morphTexture",f.morphTexture,t);else{let A=0;for(let y=0;y<b.length;y++)A+=b[y];const E=M.morphTargetsRelative?1:1-A;m.getUniforms().setValue(e,"morphTargetBaseInfluence",E),m.getUniforms().setValue(e,"morphTargetInfluences",b)}m.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),m.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:o}}function of(e,n,t,i,r){let o=new WeakMap;function f(b){const T=r.render.frame,w=b.geometry,_=n.get(b,w);if(o.get(_)!==T&&(n.update(_),o.set(_,T)),b.isInstancedMesh&&(b.hasEventListener("dispose",m)===!1&&b.addEventListener("dispose",m),o.get(b)!==T&&(t.update(b.instanceMatrix,e.ARRAY_BUFFER),b.instanceColor!==null&&t.update(b.instanceColor,e.ARRAY_BUFFER),o.set(b,T))),b.isSkinnedMesh){const A=b.skeleton;o.get(A)!==T&&(A.update(),o.set(A,T))}return _}function M(){o=new WeakMap}function m(b){const T=b.target;T.removeEventListener("dispose",m),i.releaseStatesOfObject(T),t.remove(T.instanceMatrix),T.instanceColor!==null&&t.remove(T.instanceColor)}return{update:f,dispose:M}}const sf={[ur]:"LINEAR_TONE_MAPPING",[fr]:"REINHARD_TONE_MAPPING",[cr]:"CINEON_TONE_MAPPING",[lr]:"ACES_FILMIC_TONE_MAPPING",[sr]:"AGX_TONE_MAPPING",[or]:"NEUTRAL_TONE_MAPPING",[rr]:"CUSTOM_TONE_MAPPING"};function lf(e,n,t,i,r,o){const f=new zt(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let M=null,m=null,b=null;const T=new an;T.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),T.setAttribute("uv",new kt([0,2,0,0,2,0],2));const w=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new ft(T,w),A=new fo(-1,1,1,-1,0,1);let E=null,y=null,p=!1,u,S=null,F=[],L=!1,N=performance.now();this.setSize=function(s,a){f.setSize(s,a),M!==null&&M.setSize(s,a),m!==null&&m.setSize(s,a);for(let d=0;d<F.length;d++){const C=F[d];C.setSize&&C.setSize(s,a)}},this.setEffects=function(s){F=s,L=F.length>0&&F[0].isRenderPass===!0;const a=f.width,d=f.height;F.length>0&&M===null&&(M=new zt(a,d,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),m=new zt(a,d,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));const C=r===!0&&F.some(v=>v.needsDepthTexture===!0);C!==(f.depthTexture!==null)&&(C===!0&&b===null&&(b=new Tn(a,d),o===!0&&(b.format=Zt,b.type=dn)),f.dispose(),f.depthTexture=C?b:null,f.resolveDepthBuffer=C,f.storeMultisampledDepthBuffer=C);for(let v=0;v<F.length;v++){const R=F[v];R.setSize&&R.setSize(a,d),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(b)}},this.begin=function(s,a){if(p||s.toneMapping===Xt&&F.length===0)return!1;if(S=a,a!==null){const d=a.width,C=a.height;(f.width!==d||f.height!==C)&&this.setSize(d,C)}return L===!1&&s.setRenderTarget(f),u=s.toneMapping,s.toneMapping=Xt,!0},this.hasRenderPass=function(){return L},this.end=function(s){s.toneMapping=u,p=!0;const a=performance.now(),d=(a-N)/1e3;N=a;let C=f,v=M;for(let R=0;R<F.length;R++){const I=F[R];I.enabled!==!1&&(I.render(s,v,C,d),I.needsSwap!==!1&&(C=v,v=v===M?m:M))}if(E!==s.outputColorSpace||y!==s.toneMapping){E=s.outputColorSpace,y=s.toneMapping,w.defines={},at.getTransfer(E)===$e&&(w.defines.SRGB_TRANSFER="");const R=sf[y];R&&(w.defines[R]=""),w.needsUpdate=!0}w.uniforms.tDiffuse.value=C.texture,s.setRenderTarget(S),s.render(_,A),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){f.dispose(),M!==null&&M.dispose(),m!==null&&m.dispose(),b!==null&&b.dispose(),T.dispose(),w.dispose()}}const vr=new ko,Sr=new Tn(1,1),Er=new Xa(1),xr=new ir,Mr=new Wo,Tr=new Ha,Ea=[],xa=[],Ma=new Float32Array(16),Ta=new Float32Array(9),Ra=new Float32Array(4);function mn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let o=Ea[r];if(o===void 0&&(o=new Float32Array(r),Ea[r]=o),n!==0){i.toArray(o,0);for(let f=1,M=0;f!==n;++f)M+=t,e[f].toArray(o,M)}return o}function ut(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function dt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function kn(e,n){let t=xa[n];t===void 0&&(t=new Int32Array(n),xa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function cf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function ff(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ut(t,n))return;e.uniform2fv(this.addr,n),dt(t,n)}}function uf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ut(t,n))return;e.uniform3fv(this.addr,n),dt(t,n)}}function df(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ut(t,n))return;e.uniform4fv(this.addr,n),dt(t,n)}}function pf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ut(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),dt(t,n)}else{if(ut(t,i))return;Ra.set(i),e.uniformMatrix2fv(this.addr,!1,Ra),dt(t,i)}}function hf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ut(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),dt(t,n)}else{if(ut(t,i))return;Ta.set(i),e.uniformMatrix3fv(this.addr,!1,Ta),dt(t,i)}}function mf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ut(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),dt(t,n)}else{if(ut(t,i))return;Ma.set(i),e.uniformMatrix4fv(this.addr,!1,Ma),dt(t,i)}}function _f(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ut(t,n))return;e.uniform2iv(this.addr,n),dt(t,n)}}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ut(t,n))return;e.uniform3iv(this.addr,n),dt(t,n)}}function Sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ut(t,n))return;e.uniform4iv(this.addr,n),dt(t,n)}}function Ef(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function xf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ut(t,n))return;e.uniform2uiv(this.addr,n),dt(t,n)}}function Mf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ut(t,n))return;e.uniform3uiv(this.addr,n),dt(t,n)}}function Tf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ut(t,n))return;e.uniform4uiv(this.addr,n),dt(t,n)}}function zn(e){return e.version===0&&(e.compareFunction=za,e.needsUpdate=!0),e}function Rf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?o=zn(Sr):o=vr,t.setTexture2D(n||o,r)}function Af(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Mr,r)}function bf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=zn(Er):o=Tr,t.setTextureCube(n||o,r)}function Cf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||xr,r)}function Pf(e){switch(e){case 5126:return cf;case 35664:return ff;case 35665:return uf;case 35666:return df;case 35674:return pf;case 35675:return hf;case 35676:return mf;case 5124:case 35670:return _f;case 35667:case 35671:return gf;case 35668:case 35672:return vf;case 35669:case 35673:return Sf;case 5125:return Ef;case 36294:return xf;case 36295:return Mf;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Af;case 35680:case 36300:case 36308:case 36293:return bf;case 36289:case 36303:case 36311:case 36292:return Cf}}function wf(e,n){e.uniform1fv(this.addr,n)}function Lf(e,n){const t=mn(n,this.size,2);e.uniform2fv(this.addr,t)}function Df(e,n){const t=mn(n,this.size,3);e.uniform3fv(this.addr,t)}function Uf(e,n){const t=mn(n,this.size,4);e.uniform4fv(this.addr,t)}function Nf(e,n){const t=mn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function If(e,n){const t=mn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function yf(e,n){const t=mn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Ff(e,n){e.uniform1iv(this.addr,n)}function Of(e,n){e.uniform2iv(this.addr,n)}function Bf(e,n){e.uniform3iv(this.addr,n)}function Gf(e,n){e.uniform4iv(this.addr,n)}function Hf(e,n){e.uniform1uiv(this.addr,n)}function Vf(e,n){e.uniform2uiv(this.addr,n)}function Wf(e,n){e.uniform3uiv(this.addr,n)}function kf(e,n){e.uniform4uiv(this.addr,n)}function zf(e,n,t){const i=this.cache,r=n.length,o=kn(t,r);ut(i,o)||(e.uniform1iv(this.addr,o),dt(i,o));let f;this.type===e.SAMPLER_2D_SHADOW?f=zn(Sr):f=vr;for(let M=0;M!==r;++M)t.setTexture2D(n[M]||f,o[M])}function Xf(e,n,t){const i=this.cache,r=n.length,o=kn(t,r);ut(i,o)||(e.uniform1iv(this.addr,o),dt(i,o));for(let f=0;f!==r;++f)t.setTexture3D(n[f]||Mr,o[f])}function qf(e,n,t){const i=this.cache,r=n.length,o=kn(t,r);ut(i,o)||(e.uniform1iv(this.addr,o),dt(i,o));let f;this.type===e.SAMPLER_CUBE_SHADOW?f=zn(Er):f=Tr;for(let M=0;M!==r;++M)t.setTextureCube(n[M]||f,o[M])}function Yf(e,n,t){const i=this.cache,r=n.length,o=kn(t,r);ut(i,o)||(e.uniform1iv(this.addr,o),dt(i,o));for(let f=0;f!==r;++f)t.setTexture2DArray(n[f]||xr,o[f])}function Kf(e){switch(e){case 5126:return wf;case 35664:return Lf;case 35665:return Df;case 35666:return Uf;case 35674:return Nf;case 35675:return If;case 35676:return yf;case 5124:case 35670:return Ff;case 35667:case 35671:return Of;case 35668:case 35672:return Bf;case 35669:case 35673:return Gf;case 5125:return Hf;case 36294:return Vf;case 36295:return Wf;case 36296:return kf;case 35678:case 36198:case 36298:case 36306:case 35682:return zf;case 35679:case 36299:case 36307:return Xf;case 35680:case 36300:case 36308:case 36293:return qf;case 36289:case 36303:case 36311:case 36292:return Yf}}class $f{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pf(t.type)}}class Zf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kf(t.type)}}class Qf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let o=0,f=r.length;o!==f;++o){const M=r[o];M.setValue(n,t[M.id],i)}}}const jn=/(\w+)(\])?(\[|\.)?/g;function Aa(e,n){e.seq.push(n),e.map[n.id]=n}function Jf(e,n,t){const i=e.name,r=i.length;for(jn.lastIndex=0;;){const o=jn.exec(i),f=jn.lastIndex;let M=o[1];const m=o[2]==="]",b=o[3];if(m&&(M=M|0),b===void 0||b==="["&&f+2===r){Aa(t,b===void 0?new $f(M,e,n):new Zf(M,e,n));break}else{let w=t.map[M];w===void 0&&(w=new Qf(M),Aa(t,w)),t=w}}}class In{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let f=0;f<i;++f){const M=n.getActiveUniform(t,f),m=n.getUniformLocation(t,M.name);Jf(M,m,this)}const r=[],o=[];for(const f of this.seq)f.type===n.SAMPLER_2D_SHADOW||f.type===n.SAMPLER_CUBE_SHADOW||f.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(f):o.push(f);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let o=0,f=t.length;o!==f;++o){const M=t[o],m=i[M.id];m.needsUpdate!==!1&&M.setValue(n,m.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,o=n.length;r!==o;++r){const f=n[r];f.id in t&&i.push(f)}return i}}function ba(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const jf=37297;let eu=0;function tu(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let f=r;f<o;f++){const M=f+1;i.push(`${M===n?">":" "} ${M}: ${t[f]}`)}return i.join(`
`)}const Ca=new We;function nu(e){at._getMatrix(Ca,at.workingColorSpace,e);const n=`mat3( ${Ca.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(e)){case ar:return[n,"LinearTransferOETF"];case $e:return[n,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Pa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(i&&o==="")return"";const f=/ERROR: 0:(\d+)/.exec(o);if(f){const M=parseInt(f[1]);return t.toUpperCase()+`

`+o+`

`+tu(e.getShaderSource(n),M)}else return o}function iu(e,n){const t=nu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const au={[ur]:"Linear",[fr]:"Reinhard",[cr]:"Cineon",[lr]:"ACESFilmic",[sr]:"AgX",[or]:"Neutral",[rr]:"Custom"};function ru(e,n){const t=au[n];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cn=new ye;function ou(){at.getLuminanceCoefficients(Cn);const e=Cn.x.toFixed(4),n=Cn.y.toFixed(4),t=Cn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function su(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(En).join(`
`)}function lu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function cu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=e.getActiveAttrib(n,r),f=o.name;let M=1;o.type===e.FLOAT_MAT2&&(M=2),o.type===e.FLOAT_MAT3&&(M=3),o.type===e.FLOAT_MAT4&&(M=4),t[f]={type:o.type,location:e.getAttribLocation(n,f),locationSize:M}}return t}function En(e){return e!==""}function wa(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function La(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const fu=/^[ \t]*#include +<([\w\d./]+)>/gm;function di(e){return e.replace(fu,uu)}function uu(e,n){const t=Ie[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return di(t)}const du=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Da(e){return e.replace(du,pu)}function pu(e,n,t,i){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Ua(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const hu={[Pn]:"SHADOWMAP_TYPE_PCF",[Sn]:"SHADOWMAP_TYPE_VSM"};function mu(e){return hu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _u={[on]:"ENVMAP_MODE_REFRACTION"};function gu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":_u[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vu={[Vo]:"ENVMAP_BLENDING_MULTIPLY",[Ho]:"ENVMAP_BLENDING_MIX",[Go]:"ENVMAP_BLENDING_ADD"};function Su(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":vu[e.combine]||"ENVMAP_BLENDING_NONE"}function Eu(e,n,t,i){const r=e.getContext(),o=t.defines;let f=t.vertexShader,M=t.fragmentShader;const m=mu(t),b=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",T=gu(t),w=Su(t),_=su(t),A=lu(o),E=r.createProgram();let y,p,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(En).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(En).join(`
`),p.length>0&&(p+=`
`)):(y=[Ua(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+T:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(En).join(`
`),p=[Ua(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+b:"",t.envMap?"#define "+T:"",t.envMap?"#define "+w:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xt?"#define TONE_MAPPING":"",t.toneMapping!==Xt?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Xt?ru("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,iu("linearToOutputTexel",t.outputColorSpace),ou(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(En).join(`
`)),f=di(f),f=wa(f,t),f=La(f,t),M=di(M),M=wa(M,t),M=La(M,t),f=Da(f),M=Da(M),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===ua?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ua?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=u+y+f,F=u+p+M,L=ba(r,r.VERTEX_SHADER,S),N=ba(r,r.FRAGMENT_SHADER,F);r.attachShader(E,L),r.attachShader(E,N),t.index0AttributeName!==void 0?r.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function s(v){if(e.debug.checkShaderErrors){const R=r.getProgramInfoLog(E)||"",I=r.getShaderInfoLog(L)||"",g=r.getShaderInfoLog(N)||"",U=R.trim(),k=I.trim(),V=g.trim();let G=!0,Z=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,E,L,N);else{const Y=Pa(r,L,"vertex"),ee=Pa(r,N,"fragment");it("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+U+`
`+Y+`
`+ee)}else U!==""?qe("WebGLProgram: Program Info Log:",U):(k===""||V==="")&&(Z=!1);Z&&(v.diagnostics={runnable:G,programLog:U,vertexShader:{log:k,prefix:y},fragmentShader:{log:V,prefix:p}})}r.deleteShader(L),r.deleteShader(N),a=new In(r,E),d=cu(r,E)}let a;this.getUniforms=function(){return a===void 0&&s(this),a};let d;this.getAttributes=function(){return d===void 0&&s(this),d};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(E,jf)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eu++,this.cacheKey=n,this.usedTimes=1,this.program=E,this.vertexShader=L,this.fragmentShader=N,this}let xu=0;class Mu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Tu(n),t.set(n,i)),i}}class Tu{constructor(n){this.id=xu++,this.code=n,this.usedTimes=0}}function Ru(e){return e===fn||e===oi||e===si}function Au(e,n,t,i,r,o){const f=new Oo,M=new Mu,m=new Set,b=[],T=new Map,w=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(a){return m.add(a),a===0?"uv":`uv${a}`}function E(a,d,C,v,R,I){const g=v.fog,U=R.geometry,k=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?v.environment:null,V=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,G=n.get(a.envMap||k,V),Z=_[a.type];let Y=i.precision;a.precision!==null&&(Y=i.getMaxPrecision(a.precision),Y!==a.precision&&qe("WebGLProgram.getParameters:",a.precision,"not supported, using",Y,"instead."));const ee=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_e=ee!==void 0?ee.length:0;let xe=0;U.morphAttributes.position!==void 0&&(xe=1),U.morphAttributes.normal!==void 0&&(xe=2),U.morphAttributes.color!==void 0&&(xe=3);let Fe,K,ce,ge;if(Z){const ue=Ht[Z];Fe=ue.vertexShader,K=ue.fragmentShader}else{Fe=a.vertexShader,K=a.fragmentShader;const ue=M.getVertexShaderStage(a),Ne=M.getFragmentShaderStage(a);M.update(a,ue,Ne),ce=ue.id,ge=Ne.id}const Ae=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Oe=R.isInstancedMesh===!0,ht=R.isBatchedMesh===!0,Ce=!!a.map,Qe=!!a.matcap,je=!!G,Ge=je&&G.isPMREMTexture===!0,mt=!!a.aoMap,rt=!!a.lightMap,bt=!!a.bumpMap&&a.wireframe===!1,et=!!a.normalMap,Ut=!!a.displacementMap,_t=!!a.emissiveMap,At=!!a.metalnessMap,Ct=!!a.roughnessMap,Pt=a.anisotropy>0,D=a.clearcoat>0,wt=a.diffuseRoughness>0,tt=a.dispersion>0,nt=a.retroreflectivity>0,ae=a.iridescence>0,lt=a.sheen>0,Pe=a.transmission>0,De=Pt&&!!a.anisotropyMap,h=D&&!!a.clearcoatMap,l=D&&!!a.clearcoatNormalMap,O=D&&!!a.clearcoatRoughnessMap,Q=wt&&!!a.diffuseRoughnessMap,$=ae&&!!a.iridescenceMap,ne=ae&&!!a.iridescenceThicknessMap,re=lt&&!!a.sheenColorMap,X=lt&&!!a.sheenRoughnessMap,q=!!a.specularMap,ie=!!a.specularColorMap,ve=!!a.specularIntensityMap,x=Pe&&!!a.transmissionMap,z=Pe&&!!a.thicknessMap,J=!!a.gradientMap,te=!!a.alphaMap,le=a.alphaTest>0,fe=!!a.alphaHash,we=!!a.extensions;let j=Xt;a.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(j=e.toneMapping);const Ue=Ge?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Te={shaderID:Z,shaderType:a.type,shaderName:a.name,vertexShader:Fe,fragmentShader:K,defines:a.defines,customVertexShaderID:ce,customFragmentShaderID:ge,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:Y,batching:ht,batchingColor:ht&&R._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&R.instanceColor!==null,instancingMorph:Oe&&R.morphTexture!==null,outputColorSpace:Ae===null?e.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:Ce,matcap:Qe,envMap:je,envMapMode:je&&G.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Ue.length-1:null,envMapSize:Ge?Ue[0].width:null,aoMap:mt,lightMap:rt,bumpMap:bt,normalMap:et,displacementMap:Ut,emissiveMap:_t,normalMapObjectSpace:et&&a.normalMapType===Co,normalMapTangentSpace:et&&a.normalMapType===Ni,packedNormalMap:et&&a.normalMapType===Ni&&Ru(a.normalMap.format),metalnessMap:At,roughnessMap:Ct,anisotropy:Pt,anisotropyMap:De,clearcoat:D,clearcoatMap:h,clearcoatNormalMap:l,clearcoatRoughnessMap:O,diffuseRoughness:wt,diffuseRoughnessMap:Q,dispersion:tt,retroreflection:nt,iridescence:ae,iridescenceMap:$,iridescenceThicknessMap:ne,sheen:lt,sheenColorMap:re,sheenRoughnessMap:X,specularMap:q,specularColorMap:ie,specularIntensityMap:ve,transmission:Pe,transmissionMap:x,thicknessMap:z,gradientMap:J,opaque:a.transparent===!1&&a.blending===Ln&&a.alphaToCoverage===!1,alphaMap:te,alphaTest:le,alphaHash:fe,combine:a.combine,mapUv:Ce&&A(a.map.channel),aoMapUv:mt&&A(a.aoMap.channel),lightMapUv:rt&&A(a.lightMap.channel),bumpMapUv:bt&&A(a.bumpMap.channel),normalMapUv:et&&A(a.normalMap.channel),displacementMapUv:Ut&&A(a.displacementMap.channel),emissiveMapUv:_t&&A(a.emissiveMap.channel),metalnessMapUv:At&&A(a.metalnessMap.channel),roughnessMapUv:Ct&&A(a.roughnessMap.channel),anisotropyMapUv:De&&A(a.anisotropyMap.channel),clearcoatMapUv:h&&A(a.clearcoatMap.channel),clearcoatNormalMapUv:l&&A(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&A(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&A(a.diffuseRoughnessMap.channel),iridescenceMapUv:$&&A(a.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&A(a.iridescenceThicknessMap.channel),sheenColorMapUv:re&&A(a.sheenColorMap.channel),sheenRoughnessMapUv:X&&A(a.sheenRoughnessMap.channel),specularMapUv:q&&A(a.specularMap.channel),specularColorMapUv:ie&&A(a.specularColorMap.channel),specularIntensityMapUv:ve&&A(a.specularIntensityMap.channel),transmissionMapUv:x&&A(a.transmissionMap.channel),thicknessMapUv:z&&A(a.thicknessMap.channel),alphaMapUv:te&&A(a.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(et||Pt),vertexNormals:!!U.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Ce||te),fog:!!g,useFog:a.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||U.attributes.normal===void 0&&et===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:w,reversedDepthBuffer:he,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:xe,numSunLights:d.sun.length,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numSunLightShadows:d.sunShadowMap.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ue=>ue.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:j,decodeVideoTexture:Ce&&a.map.isVideoTexture===!0&&at.getTransfer(a.map.colorSpace)===$e,decodeVideoTextureEmissive:_t&&a.emissiveMap.isVideoTexture===!0&&at.getTransfer(a.emissiveMap.colorSpace)===$e,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===Tt,flipSided:a.side===Rt,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:we&&a.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&a.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:a.customProgramCacheKey()};return Te.vertexUv1s=m.has(1),Te.vertexUv2s=m.has(2),Te.vertexUv3s=m.has(3),m.clear(),Te}function y(a){const d=[];if(a.shaderID?d.push(a.shaderID):(d.push(a.customVertexShaderID),d.push(a.customFragmentShaderID)),a.defines!==void 0)for(const C in a.defines)d.push(C),d.push(a.defines[C]);return a.isRawShaderMaterial===!1&&(p(d,a),u(d,a)),d.push(a.customProgramCacheKey),d.join()}function p(a,d){a.push(d.precision),a.push(d.outputColorSpace),a.push(d.envMapMode),a.push(d.envMapPMREM),a.push(d.envMapMaxLod),a.push(d.envMapSize),a.push(d.mapUv),a.push(d.alphaMapUv),a.push(d.lightMapUv),a.push(d.aoMapUv),a.push(d.bumpMapUv),a.push(d.normalMapUv),a.push(d.displacementMapUv),a.push(d.emissiveMapUv),a.push(d.metalnessMapUv),a.push(d.roughnessMapUv),a.push(d.anisotropyMapUv),a.push(d.clearcoatMapUv),a.push(d.clearcoatNormalMapUv),a.push(d.clearcoatRoughnessMapUv),a.push(d.diffuseRoughnessMapUv),a.push(d.iridescenceMapUv),a.push(d.iridescenceThicknessMapUv),a.push(d.sheenColorMapUv),a.push(d.sheenRoughnessMapUv),a.push(d.specularMapUv),a.push(d.specularColorMapUv),a.push(d.specularIntensityMapUv),a.push(d.transmissionMapUv),a.push(d.thicknessMapUv),a.push(d.combine),a.push(d.fogExp2),a.push(d.sizeAttenuation),a.push(d.morphTargetsCount),a.push(d.numSunLights),a.push(d.numDirLights),a.push(d.numPointLights),a.push(d.numSpotLights),a.push(d.numSpotLightMaps),a.push(d.numHemiLights),a.push(d.numRectAreaLights),a.push(d.numSunLightShadows),a.push(d.numDirLightShadows),a.push(d.numPointLightShadows),a.push(d.numSpotLightShadows),a.push(d.numSpotLightShadowsWithMaps),a.push(d.numLightProbeGrids),a.push(d.shadowMapType),a.push(d.toneMapping),a.push(d.numClippingPlanes),a.push(d.numClipIntersection),a.push(d.depthPacking)}function u(a,d){f.disableAll(),d.instancing&&f.enable(0),d.instancingColor&&f.enable(1),d.instancingMorph&&f.enable(2),d.matcap&&f.enable(3),d.envMap&&f.enable(4),d.normalMapObjectSpace&&f.enable(5),d.normalMapTangentSpace&&f.enable(6),d.clearcoat&&f.enable(7),d.iridescence&&f.enable(8),d.alphaTest&&f.enable(9),d.vertexColors&&f.enable(10),d.vertexAlphas&&f.enable(11),d.vertexUv1s&&f.enable(12),d.vertexUv2s&&f.enable(13),d.vertexUv3s&&f.enable(14),d.vertexTangents&&f.enable(15),d.anisotropy&&f.enable(16),d.alphaHash&&f.enable(17),d.batching&&f.enable(18),d.dispersion&&f.enable(19),d.retroreflection&&f.enable(24),d.diffuseRoughness&&f.enable(25),d.batchingColor&&f.enable(20),d.gradientMap&&f.enable(21),d.packedNormalMap&&f.enable(22),d.vertexNormals&&f.enable(23),a.push(f.mask),f.disableAll(),d.fog&&f.enable(0),d.useFog&&f.enable(1),d.flatShading&&f.enable(2),d.logarithmicDepthBuffer&&f.enable(3),d.reversedDepthBuffer&&f.enable(4),d.skinning&&f.enable(5),d.morphTargets&&f.enable(6),d.morphNormals&&f.enable(7),d.morphColors&&f.enable(8),d.premultipliedAlpha&&f.enable(9),d.shadowMapEnabled&&f.enable(10),d.doubleSided&&f.enable(11),d.flipSided&&f.enable(12),d.useDepthPacking&&f.enable(13),d.dithering&&f.enable(14),d.transmission&&f.enable(15),d.sheen&&f.enable(16),d.opaque&&f.enable(17),d.pointsUvs&&f.enable(18),d.decodeVideoTexture&&f.enable(19),d.decodeVideoTextureEmissive&&f.enable(20),d.alphaToCoverage&&f.enable(21),d.numLightProbeGrids>0&&f.enable(22),d.hasPositionAttribute&&f.enable(23),a.push(f.mask)}function S(a){const d=_[a.type];let C;if(d){const v=Ht[d];C=bo.clone(v.uniforms)}else C=a.uniforms;return C}function F(a,d){let C=T.get(d);return C!==void 0?++C.usedTimes:(C=new Eu(e,d,a,r),b.push(C),T.set(d,C)),C}function L(a){if(--a.usedTimes===0){const d=b.indexOf(a);b[d]=b[b.length-1],b.pop(),T.delete(a.cacheKey),a.destroy()}}function N(a){M.remove(a)}function s(){M.dispose()}return{getParameters:E,getProgramCacheKey:y,getUniforms:S,acquireProgram:F,releaseProgram:L,releaseShaderCache:N,programs:b,dispose:s}}function bu(){let e=new WeakMap;function n(f){return e.has(f)}function t(f){let M=e.get(f);return M===void 0&&(M={},e.set(f,M)),M}function i(f){e.delete(f)}function r(f,M,m){e.get(f)[M]=m}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:o}}function Cu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Na(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ia(){const e=[];let n=0;const t=[],i=[],r=[];function o(){n=0,t.length=0,i.length=0,r.length=0}function f(_){let A=0;return _.isInstancedMesh&&(A+=2),_.isSkinnedMesh&&(A+=1),A}function M(_,A,E,y,p,u){let S=e[n];return S===void 0?(S={id:_.id,object:_,geometry:A,material:E,materialVariant:f(_),groupOrder:y,renderOrder:_.renderOrder,z:p,group:u},e[n]=S):(S.id=_.id,S.object=_,S.geometry=A,S.material=E,S.materialVariant=f(_),S.groupOrder=y,S.renderOrder=_.renderOrder,S.z=p,S.group=u),n++,S}function m(_,A,E,y,p,u,S){S.reversedDepth===!0&&(p=-p);const F=M(_,A,E,y,p,u);E.transmission>0?i.push(F):E.transparent===!0?r.push(F):t.push(F)}function b(_,A,E,y,p,u){const S=M(_,A,E,y,p,u);E.transmission>0?i.unshift(S):E.transparent===!0?r.unshift(S):t.unshift(S)}function T(_,A){t.length>1&&t.sort(_||Cu),i.length>1&&i.sort(A||Na),r.length>1&&r.sort(A||Na)}function w(){for(let _=n,A=e.length;_<A;_++){const E=e[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:m,unshift:b,finish:w,sort:T}}function Pu(){let e=new WeakMap;function n(i,r){const o=e.get(i);let f;return o===void 0?(f=new Ia,e.set(i,[f])):r>=o.length?(f=new Ia,o.push(f)):f=o[r],f}function t(){e=new WeakMap}return{get:n,dispose:t}}function wu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ye,color:new Ze};break;case"SpotLight":t={position:new ye,direction:new ye,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ye,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ye,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return e[n.id]=t,t}}}function Lu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Du=0;function Uu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Nu(e){const n=new wu,t=Lu(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new ye,o=new Yt,f=new Yt;function M(b){let T=0,w=0,_=0,A=0,E=0,y=0,p=0,u=0,S=0,F=0,L=0,N=0,s=0,a=0,d=0,C=0;b.sort(Uu);for(let R=0,I=b.length;R<I;R++){const g=b[R],U=g.color,k=g.intensity,V=g.distance;let G=null;if(g.shadow&&g.shadow.map&&(g.shadow.map.texture.format===fn?G=g.shadow.map.texture:G=g.shadow.map.depthTexture||g.shadow.map.texture),g.isAmbientLight)T+=U.r*k,w+=U.g*k,_+=U.b*k;else if(g.isSunLight){const Z=n.get(g);if(Z.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){const Y=g.shadow,ee=t.get(g);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[E]=ee,i.sunShadowMap[E]=G;const _e=Y.getViewportCount();for(let xe=0;xe<_e;xe++)i.sunShadowMatrix[y+xe]=Y.getMatrix(xe),i.sunShadowCascade[y+xe]=Y._cascadeData[xe];y+=_e,E++}i.sun[A]=Z,A++}else if(g.isDirectionalLight){const Z=n.get(g);if(Z.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){const Y=g.shadow,ee=t.get(g);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.directionalShadow[p]=ee,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=g.shadow.matrix,N++}i.directional[p]=Z,p++}else if(g.isSpotLight){const Z=n.get(g);Z.position.setFromMatrixPosition(g.matrixWorld),Z.color.copy(U).multiplyScalar(k),Z.distance=V,Z.coneCos=Math.cos(g.angle),Z.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),Z.decay=g.decay,i.spot[S]=Z;const Y=g.shadow;if(g.map&&(i.spotLightMap[d]=g.map,d++,Y.updateMatrices(g),g.castShadow&&C++),i.spotLightMatrix[S]=Y.matrix,g.castShadow){const ee=t.get(g);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.spotShadow[S]=ee,i.spotShadowMap[S]=G,a++}S++}else if(g.isRectAreaLight){const Z=n.get(g);Z.color.copy(U).multiplyScalar(k),Z.halfWidth.set(g.width*.5,0,0),Z.halfHeight.set(0,g.height*.5,0),i.rectArea[F]=Z,F++}else if(g.isPointLight){const Z=n.get(g);if(Z.color.copy(g.color).multiplyScalar(g.intensity),Z.distance=g.distance,Z.decay=g.decay,g.castShadow){const Y=g.shadow,ee=t.get(g);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,i.pointShadow[u]=ee,i.pointShadowMap[u]=G,i.pointShadowMatrix[u]=g.shadow.matrix,s++}i.point[u]=Z,u++}else if(g.isHemisphereLight){const Z=n.get(g);Z.skyColor.copy(g.color).multiplyScalar(k),Z.groundColor.copy(g.groundColor).multiplyScalar(k),i.hemi[L]=Z,L++}}F>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=T,i.ambient[1]=w,i.ambient[2]=_;const v=i.hash;(v.sunLength!==A||v.directionalLength!==p||v.pointLength!==u||v.spotLength!==S||v.rectAreaLength!==F||v.hemiLength!==L||v.numSunShadows!==E||v.numDirectionalShadows!==N||v.numPointShadows!==s||v.numSpotShadows!==a||v.numSpotMaps!==d)&&(i.sun.length=A,i.directional.length=p,i.spot.length=S,i.rectArea.length=F,i.point.length=u,i.hemi.length=L,i.sunShadow.length=E,i.sunShadowMap.length=E,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=s,i.pointShadowMap.length=s,i.pointShadowMatrix.length=s,i.spotShadow.length=a,i.spotShadowMap.length=a,i.spotLightMatrix.length=a+d-C,i.spotLightMap.length=d,i.numSpotLightShadowsWithMaps=C,v.sunLength=A,v.directionalLength=p,v.pointLength=u,v.spotLength=S,v.rectAreaLength=F,v.hemiLength=L,v.numSunShadows=E,v.numDirectionalShadows=N,v.numPointShadows=s,v.numSpotShadows=a,v.numSpotMaps=d,i.version=Du++)}function m(b,T){let w=0,_=0,A=0,E=0,y=0,p=0;const u=T.matrixWorldInverse;for(let S=0,F=b.length;S<F;S++){const L=b[S];if(L.isSunLight){const N=i.sun[w];N.direction.setFromMatrixPosition(L.matrixWorld),N.direction.transformDirection(u),w++}else if(L.isDirectionalLight){const N=i.directional[_];N.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(u),_++}else if(L.isSpotLight){const N=i.spot[E];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(u),N.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(u),E++}else if(L.isRectAreaLight){const N=i.rectArea[y];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(u),f.identity(),o.copy(L.matrixWorld),o.premultiply(u),f.extractRotation(o),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),N.halfWidth.applyMatrix4(f),N.halfHeight.applyMatrix4(f),y++}else if(L.isPointLight){const N=i.point[A];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(u),A++}else if(L.isHemisphereLight){const N=i.hemi[p];N.direction.setFromMatrixPosition(L.matrixWorld),N.direction.transformDirection(u),p++}}}return{setup:M,setupView:m,state:i}}function ya(e){const n=new Nu(e),t=[],i=[],r=[];function o(w){T.camera=w,t.length=0,i.length=0,r.length=0}function f(w){w.isLightProbeGrid?r.push(w):t.push(w)}function M(w){i.push(w)}function m(){n.setup(t),r.sort((w,_)=>w.priority-_.priority||w.id-_.id)}function b(w){n.setupView(t,w)}const T={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:T,setupLights:m,setupLightsView:b,pushLight:f,pushShadow:M}}function Iu(e){let n=new WeakMap;function t(r,o=0){const f=n.get(r);let M;return f===void 0?(M=new ya(e),n.set(r,[M])):o>=f.length?(M=new ya(e),f.push(M)):M=f[o],M}function i(){n=new WeakMap}return{get:t,dispose:i}}const yu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ou=[new ye(1,0,0),new ye(-1,0,0),new ye(0,1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1)],Bu=[new ye(0,-1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1),new ye(0,-1,0),new ye(0,-1,0)],Fa=new Yt,vn=new ye,ei=new ye;function Gu(e,n,t){let i=new Ga;const r=new Et,o=new Et,f=new St,M=new oo,m=new so,b={},T=t.maxTextureSize,w={[Mn]:Rt,[Rt]:Mn,[Tt]:Tt},_=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:yu,fragmentShader:Fu}),A=_.clone();A.defines.HORIZONTAL_PASS=1;const E=new an;E.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ft(E,_),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pn;let u=this.type;this.render=function(s,a,d){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||s.length===0)return;this.type===lo&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pn);const C=e.getRenderTarget(),v=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),I=e.state;I.setBlending(tn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const g=u!==this.type;g&&a.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=s.length;U<k;U++){const V=s[U],G=V.shadow;if(G===void 0){qe("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const Z=G.getFrameExtents();r.multiply(Z),o.copy(G.mapSize),(r.x>T||r.y>T)&&(r.x>T&&(o.x=Math.floor(T/Z.x),r.x=o.x*Z.x,G.mapSize.x=o.x),r.y>T&&(o.y=Math.floor(T/Z.y),r.y=o.y*Z.y,G.mapSize.y=o.y));const Y=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||g===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Sn){if(V.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new zt(r.x,r.y,{format:fn,type:Kt,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new Tn(r.x,r.y,Wt),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=un,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Dt,G.map.depthTexture.magFilter=Dt}else V.isPointLight?(G.map=new Wn(r.x),G.map.depthTexture=new Xa(r.x,rn)):(G.map=new zt(r.x,r.y),G.map.depthTexture=new Tn(r.x,r.y,rn)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=un,this.type===Pn?(G.map.depthTexture.compareFunction=Y?Wa:ka,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Dt,G.map.depthTexture.magFilter=Dt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const ee=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,d);const _e=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:d.layers;for(let xe=0;xe<ee;xe++){const Fe=G.getCamera(xe);if(V.isPointLight){const K=G.camera,ce=G.matrix,ge=V.distance||K.far;ge!==K.far&&(K.far=ge,K.updateProjectionMatrix()),vn.setFromMatrixPosition(V.matrixWorld),K.position.copy(vn),ei.copy(K.position),ei.add(Ou[xe]),K.up.copy(Bu[xe]),K.lookAt(ei),K.updateMatrixWorld(),ce.makeTranslation(-vn.x,-vn.y,-vn.z),Fa.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Fa,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(G.map),e.clear());const K=G.getViewport(xe);f.set(o.x*K.x,o.y*K.y,o.x*K.z,o.y*K.w),I.viewport(f)}i=G.getFrustum(xe),L(a,d,Fe,V,_e,this.type)}G.isPointLightShadow!==!0&&this.type===Sn&&S(G,d),G.needsUpdate=!1}u=this.type,p.needsUpdate=!1,e.setRenderTarget(C,v,R)};function S(s,a){const d=n.update(y);_.defines.VSM_SAMPLES!==s.blurSamples&&(_.defines.VSM_SAMPLES=s.blurSamples,A.defines.VSM_SAMPLES=s.blurSamples,_.needsUpdate=!0,A.needsUpdate=!0),s.mapPass===null?s.mapPass=new zt(r.x,r.y,{format:fn,type:Kt}):(s.mapPass.width!==s.map.width||s.mapPass.height!==s.map.height)&&s.mapPass.setSize(s.map.width,s.map.height),_.uniforms.shadow_pass.value=s.map.depthTexture,_.uniforms.resolution.value.set(s.map.width,s.map.height),_.uniforms.radius.value=s.radius,e.setRenderTarget(s.mapPass),e.clear(),e.renderBufferDirect(a,null,d,_,y,null),A.uniforms.shadow_pass.value=s.mapPass.texture,A.uniforms.resolution.value.set(s.map.width,s.map.height),A.uniforms.radius.value=s.radius,e.setRenderTarget(s.map),e.clear(),e.renderBufferDirect(a,null,d,A,y,null)}function F(s,a,d,C){let v=null;const R=d.isPointLight===!0?s.customDistanceMaterial:s.customDepthMaterial;if(R!==void 0)v=R;else if(v=d.isPointLight===!0?m:M,e.localClippingEnabled&&a.clipShadows===!0&&Array.isArray(a.clippingPlanes)&&a.clippingPlanes.length!==0||a.displacementMap&&a.displacementScale!==0||a.alphaMap&&a.alphaTest>0||a.map&&a.alphaTest>0||a.alphaToCoverage===!0){const I=v.uuid,g=a.uuid;let U=b[I];U===void 0&&(U={},b[I]=U);let k=U[g];k===void 0&&(k=v.clone(),U[g]=k,a.addEventListener("dispose",N)),v=k}if(v.visible=a.visible,v.wireframe=a.wireframe,C===Sn?v.side=a.shadowSide!==null?a.shadowSide:a.side:v.side=a.shadowSide!==null?a.shadowSide:w[a.side],v.alphaMap=a.alphaMap,v.alphaTest=a.alphaToCoverage===!0?.5:a.alphaTest,v.map=a.map,v.clipShadows=a.clipShadows,v.clippingPlanes=a.clippingPlanes,v.clipIntersection=a.clipIntersection,v.displacementMap=a.displacementMap,v.displacementScale=a.displacementScale,v.displacementBias=a.displacementBias,v.wireframeLinewidth=a.wireframeLinewidth,v.linewidth=a.linewidth,d.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=e.properties.get(v);I.light=d}return v}function L(s,a,d,C,v,R){if(s.visible===!1)return;if(s.layers.test(v)&&(s.isMesh||s.isLine||s.isPoints)&&(s.castShadow||s.receiveShadow&&R===Sn)&&(!s.frustumCulled||s.intersectsFrustum(i))){s.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,s.matrixWorld);const U=n.update(s),k=s.material;if(Array.isArray(k)){const V=U.groups;for(let G=0,Z=V.length;G<Z;G++){const Y=V[G],ee=k[Y.materialIndex];if(ee&&ee.visible){const _e=F(s,ee,C,R);s.onBeforeShadow(e,s,a,d,U,_e,Y),e.renderBufferDirect(d,null,U,_e,s,Y),s.onAfterShadow(e,s,a,d,U,_e,Y)}}}else if(k.visible){const V=F(s,k,C,R);s.onBeforeShadow(e,s,a,d,U,V,null),e.renderBufferDirect(d,null,U,V,s,null),s.onAfterShadow(e,s,a,d,U,V,null)}}const g=s.children;for(let U=0,k=g.length;U<k;U++)L(g[U],a,d,C,v,R)}function N(s){s.target.removeEventListener("dispose",N);for(const d in b){const C=b[d],v=s.target.uuid;v in C&&(C[v].dispose(),delete C[v])}}}function Hu(e,n){function t(){let x=!1;const z=new St;let J=null;const te=new St(0,0,0,0);return{setMask:function(le){J!==le&&!x&&(e.colorMask(le,le,le,le),J=le)},setLocked:function(le){x=le},setClear:function(le,fe,we,j,Ue){Ue===!0&&(le*=j,fe*=j,we*=j),z.set(le,fe,we,j),te.equals(z)===!1&&(e.clearColor(le,fe,we,j),te.copy(z))},reset:function(){x=!1,J=null,te.set(-1,0,0,0)}}}function i(){let x=!1,z=!1,J=null,te=null,le=null;return{setReversed:function(fe){if(z!==fe){const we=n.get("EXT_clip_control");fe?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),z=fe;const j=le;le=null,this.setClear(j)}},getReversed:function(){return z},setTest:function(fe){fe?he(e.DEPTH_TEST):Oe(e.DEPTH_TEST)},setMask:function(fe){J!==fe&&!x&&(e.depthMask(fe),J=fe)},setFunc:function(fe){if(z&&(fe=zo[fe]),te!==fe){switch(fe){case Mo:e.depthFunc(e.NEVER);break;case xo:e.depthFunc(e.ALWAYS);break;case Eo:e.depthFunc(e.LESS);break;case Ci:e.depthFunc(e.LEQUAL);break;case So:e.depthFunc(e.EQUAL);break;case vo:e.depthFunc(e.GEQUAL);break;case go:e.depthFunc(e.GREATER);break;case _o:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}te=fe}},setLocked:function(fe){x=fe},setClear:function(fe){le!==fe&&(le=fe,z&&(fe=1-fe),e.clearDepth(fe))},reset:function(){x=!1,J=null,te=null,le=null,z=!1}}}function r(){let x=!1,z=null,J=null,te=null,le=null,fe=null,we=null,j=null,Ue=null;return{setTest:function(Te){x||(Te?he(e.STENCIL_TEST):Oe(e.STENCIL_TEST))},setMask:function(Te){z!==Te&&!x&&(e.stencilMask(Te),z=Te)},setFunc:function(Te,ue,Ne){(J!==Te||te!==ue||le!==Ne)&&(e.stencilFunc(Te,ue,Ne),J=Te,te=ue,le=Ne)},setOp:function(Te,ue,Ne){(fe!==Te||we!==ue||j!==Ne)&&(e.stencilOp(Te,ue,Ne),fe=Te,we=ue,j=Ne)},setLocked:function(Te){x=Te},setClear:function(Te){Ue!==Te&&(e.clearStencil(Te),Ue=Te)},reset:function(){x=!1,z=null,J=null,te=null,le=null,fe=null,we=null,j=null,Ue=null}}}const o=new t,f=new i,M=new r;let m={};const b=new WeakMap;let T={},w={},_={},A=new WeakMap,E=[],y=null,p=!1,u=null,S=null,F=null,L=null,N=null,s=null,a=null,d=new Ze(0,0,0),C=0,v=!1,R=null,I=null,g=null,U=null,k=null;const V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=Z>=2);let ee=null,_e={};const xe=e.getParameter(e.SCISSOR_BOX),Fe=e.getParameter(e.VIEWPORT),K=new St().fromArray(xe),ce=new St().fromArray(Fe);function ge(x,z,J,te){const le=new Uint8Array(4),fe=e.createTexture();e.bindTexture(x,fe),e.texParameteri(x,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(x,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<J;we++)x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY?e.texImage3D(z,0,e.RGBA,1,1,te,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(z+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return fe}const Ae={};Ae[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),Ae[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ae[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),f.setClear(1),M.setClear(0),he(e.DEPTH_TEST),f.setFunc(Ci),et(!1),Ut(wi),he(e.CULL_FACE),rt(tn);function he(x){T[x]!==!0&&(e.enable(x),T[x]=!0)}function Oe(x){T[x]!==!1&&(e.disable(x),T[x]=!1)}function ht(x,z){return x===e.FRAMEBUFFER?_[e.DRAW_FRAMEBUFFER]===z&&_[e.READ_FRAMEBUFFER]===z?!1:(e.bindFramebuffer(e.FRAMEBUFFER,z),_[e.DRAW_FRAMEBUFFER]=z,_[e.READ_FRAMEBUFFER]=z,!0):_[x]===z?!1:(e.bindFramebuffer(x,z),_[x]=z,!0)}function Ce(x){return x===e.FRAMEBUFFER&&(x=e.DRAW_FRAMEBUFFER),_[x]||null}function Qe(x,z){let J=E,te=!1;if(x){J=A.get(z),J===void 0&&(J=[],A.set(z,J));const le=x.textures;if(J.length!==le.length||J[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,we=le.length;fe<we;fe++)J[fe]=e.COLOR_ATTACHMENT0+fe;J.length=le.length,te=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,te=!0);te&&e.drawBuffers(J)}function je(x){return y!==x?(e.useProgram(x),y=x,!0):!1}const Ge={[gn]:e.FUNC_ADD,[Or]:e.FUNC_SUBTRACT,[Fr]:e.FUNC_REVERSE_SUBTRACT};Ge[Xo]=e.MIN,Ge[qo]=e.MAX;const mt={[Jr]:e.ZERO,[Qr]:e.ONE,[Zr]:e.SRC_COLOR,[$r]:e.SRC_ALPHA,[Kr]:e.SRC_ALPHA_SATURATE,[Yr]:e.DST_COLOR,[qr]:e.DST_ALPHA,[Xr]:e.ONE_MINUS_SRC_COLOR,[zr]:e.ONE_MINUS_SRC_ALPHA,[kr]:e.ONE_MINUS_DST_COLOR,[Wr]:e.ONE_MINUS_DST_ALPHA,[Vr]:e.CONSTANT_COLOR,[Hr]:e.ONE_MINUS_CONSTANT_COLOR,[Gr]:e.CONSTANT_ALPHA,[Br]:e.ONE_MINUS_CONSTANT_ALPHA};function rt(x,z,J,te,le,fe,we,j,Ue,Te){if(x===tn){p===!0&&(Oe(e.BLEND),p=!1);return}if(p===!1&&(he(e.BLEND),p=!0),x!==Ao){if(x!==u||Te!==v){if((S!==gn||N!==gn)&&(e.blendEquation(e.FUNC_ADD),S=gn,N=gn),Te)switch(x){case Ln:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ui:e.blendFunc(e.ONE,e.ONE);break;case Di:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Li:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:it("WebGLState: Invalid blending: ",x);break}else switch(x){case Ln:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ui:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Di:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Li:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",x);break}F=null,L=null,s=null,a=null,d.set(0,0,0),C=0,u=x,v=Te}return}le=le||z,fe=fe||J,we=we||te,(z!==S||le!==N)&&(e.blendEquationSeparate(Ge[z],Ge[le]),S=z,N=le),(J!==F||te!==L||fe!==s||we!==a)&&(e.blendFuncSeparate(mt[J],mt[te],mt[fe],mt[we]),F=J,L=te,s=fe,a=we),(j.equals(d)===!1||Ue!==C)&&(e.blendColor(j.r,j.g,j.b,Ue),d.copy(j),C=Ue),u=x,v=!1}function bt(x,z){x.side===Tt?Oe(e.CULL_FACE):he(e.CULL_FACE);let J=x.side===Rt;z&&(J=!J),et(J),x.blending===Ln&&x.transparent===!1?rt(tn):rt(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),f.setFunc(x.depthFunc),f.setTest(x.depthTest),f.setMask(x.depthWrite),o.setMask(x.colorWrite);const te=x.stencilWrite;M.setTest(te),te&&(M.setMask(x.stencilWriteMask),M.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),M.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),At(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function et(x){R!==x&&(x?e.frontFace(e.CW):e.frontFace(e.CCW),R=x)}function Ut(x){x!==To?(he(e.CULL_FACE),x!==I&&(x===wi?e.cullFace(e.BACK):x===Ro?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Oe(e.CULL_FACE),I=x}function _t(x){x!==g&&(G&&e.lineWidth(x),g=x)}function At(x,z,J){x?(he(e.POLYGON_OFFSET_FILL),(U!==z||k!==J)&&(U=z,k=J,f.getReversed()&&(z=-z,J=-J),e.polygonOffset(z,J))):Oe(e.POLYGON_OFFSET_FILL)}function Ct(x){x?he(e.SCISSOR_TEST):Oe(e.SCISSOR_TEST)}function Pt(x){x===void 0&&(x=e.TEXTURE0+V-1),ee!==x&&(e.activeTexture(x),ee=x)}function D(x,z,J){J===void 0&&(ee===null?J=e.TEXTURE0+V-1:J=ee);let te=_e[J];te===void 0&&(te={type:void 0,texture:void 0},_e[J]=te),(te.type!==x||te.texture!==z)&&(ee!==J&&(e.activeTexture(J),ee=J),e.bindTexture(x,z||Ae[x]),te.type=x,te.texture=z)}function wt(){const x=_e[ee];x!==void 0&&x.type!==void 0&&(e.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function tt(){try{e.compressedTexImage2D(...arguments)}catch(x){it("WebGLState:",x)}}function nt(){try{e.compressedTexImage3D(...arguments)}catch(x){it("WebGLState:",x)}}function ae(){try{e.texSubImage2D(...arguments)}catch(x){it("WebGLState:",x)}}function lt(){try{e.texSubImage3D(...arguments)}catch(x){it("WebGLState:",x)}}function Pe(){try{e.compressedTexSubImage2D(...arguments)}catch(x){it("WebGLState:",x)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(x){it("WebGLState:",x)}}function h(){try{e.texStorage2D(...arguments)}catch(x){it("WebGLState:",x)}}function l(){try{e.texStorage3D(...arguments)}catch(x){it("WebGLState:",x)}}function O(){try{e.texImage2D(...arguments)}catch(x){it("WebGLState:",x)}}function Q(){try{e.texImage3D(...arguments)}catch(x){it("WebGLState:",x)}}function $(x){return w[x]!==void 0?w[x]:e.getParameter(x)}function ne(x,z){w[x]!==z&&(e.pixelStorei(x,z),w[x]=z)}function re(x){K.equals(x)===!1&&(e.scissor(x.x,x.y,x.z,x.w),K.copy(x))}function X(x){ce.equals(x)===!1&&(e.viewport(x.x,x.y,x.z,x.w),ce.copy(x))}function q(x,z){let J=b.get(z);J===void 0&&(J=new WeakMap,b.set(z,J));let te=J.get(x);te===void 0&&(te=e.getUniformBlockIndex(z,x.name),e.uniformBlockBinding(z,te,te),J.set(x,te))}function ie(x,z,J){const le=b.get(z).get(x);m[le]!==J&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,J),m[le]=J)}function ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),f.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),T={},w={},ee=null,_e={},_={},m={},A=new WeakMap,E=[],y=null,p=!1,u=null,S=null,F=null,L=null,N=null,s=null,a=null,d=new Ze(0,0,0),C=0,v=!1,R=null,I=null,g=null,U=null,k=null,K.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),o.reset(),f.reset(),M.reset()}return{buffers:{color:o,depth:f,stencil:M},enable:he,disable:Oe,bindFramebuffer:ht,getBoundFramebuffer:Ce,drawBuffers:Qe,useProgram:je,setBlending:rt,setMaterial:bt,setFlipSided:et,setCullFace:Ut,setLineWidth:_t,setPolygonOffset:At,setScissorTest:Ct,activeTexture:Pt,bindTexture:D,unbindTexture:wt,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:O,texImage3D:Q,pixelStorei:ne,getParameter:$,updateUBOMapping:q,uniformBlockBinding:ie,texStorage2D:h,texStorage3D:l,texSubImage2D:ae,texSubImage3D:lt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:De,scissor:re,viewport:X,reset:ve}}function Vu(e,n,t,i,r,o,f){const M=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),b=new Et,T=new WeakMap,w=new Set;let _;const A=new WeakMap,E=new Set,y=new FinalizationRegistry(h=>E.delete(h));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(h,l){return p?new OffscreenCanvas(h,l):Bo("canvas")}function S(h,l,O){let Q=1;const $=De(h);if(($.width>O||$.height>O)&&(Q=O/Math.max($.width,$.height)),Q<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){const ne=Math.floor(Q*$.width),re=Math.floor(Q*$.height);_===void 0&&(_=u(ne,re));const X=l?u(ne,re):_;return X.width=ne,X.height=re,X.getContext("2d").drawImage(h,0,0,ne,re),qe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ne+"x"+re+")."),X}else return"data"in h&&qe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),h;return h}function F(h){return h.type===Wt&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:h.generateMipmaps}function L(h){e.generateMipmap(h)}function N(h){return h.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?e.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function s(h,l,O,Q,$,ne=!1){if(h!==null){if(e[h]!==void 0)return e[h];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let re;Q&&(re=n.get("EXT_texture_norm16"),re||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=l;if(l===e.RED&&(O===e.FLOAT&&(X=e.R32F),O===e.HALF_FLOAT&&(X=e.R16F),O===e.UNSIGNED_BYTE&&(X=e.R8),O===e.UNSIGNED_SHORT&&re&&(X=re.R16_EXT),O===e.SHORT&&re&&(X=re.R16_SNORM_EXT)),l===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(X=e.R8UI),O===e.UNSIGNED_SHORT&&(X=e.R16UI),O===e.UNSIGNED_INT&&(X=e.R32UI),O===e.BYTE&&(X=e.R8I),O===e.SHORT&&(X=e.R16I),O===e.INT&&(X=e.R32I)),l===e.RG&&(O===e.FLOAT&&(X=e.RG32F),O===e.HALF_FLOAT&&(X=e.RG16F),O===e.UNSIGNED_BYTE&&(X=e.RG8),O===e.UNSIGNED_SHORT&&re&&(X=re.RG16_EXT),O===e.SHORT&&re&&(X=re.RG16_SNORM_EXT)),l===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(X=e.RG8UI),O===e.UNSIGNED_SHORT&&(X=e.RG16UI),O===e.UNSIGNED_INT&&(X=e.RG32UI),O===e.BYTE&&(X=e.RG8I),O===e.SHORT&&(X=e.RG16I),O===e.INT&&(X=e.RG32I)),l===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(X=e.RGB8UI),O===e.UNSIGNED_SHORT&&(X=e.RGB16UI),O===e.UNSIGNED_INT&&(X=e.RGB32UI),O===e.BYTE&&(X=e.RGB8I),O===e.SHORT&&(X=e.RGB16I),O===e.INT&&(X=e.RGB32I)),l===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),O===e.UNSIGNED_INT&&(X=e.RGBA32UI),O===e.BYTE&&(X=e.RGBA8I),O===e.SHORT&&(X=e.RGBA16I),O===e.INT&&(X=e.RGBA32I)),l===e.RGB&&(O===e.UNSIGNED_SHORT&&re&&(X=re.RGB16_EXT),O===e.SHORT&&re&&(X=re.RGB16_SNORM_EXT),O===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),O===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),l===e.RGBA){const q=ne?ar:at.getTransfer($);O===e.FLOAT&&(X=e.RGBA32F),O===e.HALF_FLOAT&&(X=e.RGBA16F),O===e.UNSIGNED_BYTE&&(X=q===$e?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT&&re&&(X=re.RGBA16_EXT),O===e.SHORT&&re&&(X=re.RGBA16_SNORM_EXT),O===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&n.get("EXT_color_buffer_float"),X}function a(h,l){let O;return h?l===null||l===rn||l===dn?O=e.DEPTH24_STENCIL8:l===Wt?O=e.DEPTH32F_STENCIL8:l===Fn&&(O=e.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===rn||l===dn?O=e.DEPTH_COMPONENT24:l===Wt?O=e.DEPTH_COMPONENT32F:l===Fn&&(O=e.DEPTH_COMPONENT16),O}function d(h,l){return F(h)===!0||h.isFramebufferTexture&&h.minFilter!==Dt&&h.minFilter!==Ft?Math.log2(Math.max(l.width,l.height))+1:h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?l.mipmaps.length:1}function C(h){const l=new WeakRef(h);i.get(h).__ref=l,E.add(l),y.register(h,l,l)}function v(h){const l=i.get(h).__ref;l!==void 0&&(E.delete(l),y.unregister(l))}function R(h){g(h.target)}function I(h){U(h.target)}function g(h){h.removeEventListener("dispose",R),v(h),V(h),h.isVideoTexture&&T.delete(h),h.isHTMLTexture&&w.delete(h)}function U(h){h.removeEventListener("dispose",I),v(h),Z(h)}function k(){for(const h of E){const l=h.deref();l!==void 0&&(l.isRenderTarget===!0?U(l):g(l))}E.clear(),w.clear()}function V(h){const l=i.get(h);if(l.__webglInit===void 0)return;const O=h.source,Q=A.get(O);if(Q){const $=Q[l.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(h),Object.keys(Q).length===0&&A.delete(O)}i.remove(h)}function G(h){const l=i.get(h);e.deleteTexture(l.__webglTexture);const O=h.source,Q=A.get(O);delete Q[l.__cacheKey],f.memory.textures--}function Z(h){const l=i.get(h);l.__depthDisposeCallback&&l.__depthDisposeCallback();const O=h.depthTexture;if(O&&O.renderTarget===h&&g(O),h.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(l.__webglFramebuffer[$]))for(let ne=0;ne<l.__webglFramebuffer[$].length;ne++)e.deleteFramebuffer(l.__webglFramebuffer[$][ne]);else e.deleteFramebuffer(l.__webglFramebuffer[$]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[$])}else{if(Array.isArray(l.__webglFramebuffer))for(let $=0;$<l.__webglFramebuffer.length;$++)e.deleteFramebuffer(l.__webglFramebuffer[$]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let $=0;$<l.__webglColorRenderbuffer.length;$++)l.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[$]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}const Q=h.textures;for(let $=0,ne=Q.length;$<ne;$++){const re=i.get(Q[$]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),f.memory.textures--),i.remove(Q[$])}i.remove(h)}let Y=0;function ee(){Y=0}function _e(){return Y}function xe(h){Y=h}function Fe(){const h=Y;return h>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(h+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,h}function K(h){const l=[];return l.push(h.wrapS),l.push(h.wrapT),l.push(h.wrapR||0),l.push(h.magFilter),l.push(h.minFilter),l.push(h.anisotropy),l.push(h.internalFormat),l.push(h.format),l.push(h.type),l.push(h.generateMipmaps),l.push(h.mipmapsAutoUpdate),l.push(h.premultiplyAlpha),l.push(h.flipY),l.push(h.unpackAlignment),l.push(h.colorSpace),l.join()}function ce(h,l){const O=i.get(h);if(h.isVideoTexture&&lt(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&O.__version!==h.version){const Q=h.image;if(Q===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(O,h,l);return}}else h.isExternalTexture&&(O.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+l)}function ge(h,l){const O=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&O.__version!==h.version){rt(O,h,l);return}else h.isExternalTexture&&(O.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+l)}function Ae(h,l){const O=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&O.__version!==h.version){rt(O,h,l);return}t.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+l)}function he(h,l){const O=i.get(h);if(h.version>0&&O.__version!==h.version){bt(O,h,l);return}t.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+l)}const Oe={[Va]:e.REPEAT,[ai]:e.CLAMP_TO_EDGE,[jr]:e.MIRRORED_REPEAT},ht={[Dt]:e.NEAREST,[Yn]:e.NEAREST_MIPMAP_NEAREST,[Pi]:e.NEAREST_MIPMAP_LINEAR,[Ft]:e.LINEAR,[eo]:e.LINEAR_MIPMAP_NEAREST,[cn]:e.LINEAR_MIPMAP_LINEAR},Ce={[ro]:e.NEVER,[za]:e.ALWAYS,[ao]:e.LESS,[ka]:e.LEQUAL,[io]:e.EQUAL,[Wa]:e.GEQUAL,[no]:e.GREATER,[to]:e.NOTEQUAL};function Qe(h,l){let O=l.magFilter,Q=l.minFilter;if(l.type===Wt&&l.format!==un&&l.format!==Zt&&n.has("OES_texture_float_linear")===!1&&((O!==Dt||Q!==Dt&&Q!==Yn)&&qa("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Dt,Q=Q!==Dt&&Q!==Ft&&l.mipmaps.length>0?Yn:Dt),e.texParameteri(h,e.TEXTURE_WRAP_S,Oe[l.wrapS]),e.texParameteri(h,e.TEXTURE_WRAP_T,Oe[l.wrapT]),(h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY)&&e.texParameteri(h,e.TEXTURE_WRAP_R,Oe[l.wrapR]),e.texParameteri(h,e.TEXTURE_MAG_FILTER,ht[O]),e.texParameteri(h,e.TEXTURE_MIN_FILTER,ht[Q]),l.compareFunction&&(e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,Ce[l.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===Dt||l.minFilter!==Pi&&l.minFilter!==cn||l.type===Wt&&n.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||i.get(l).__currentAnisotropy){const $=n.get("EXT_texture_filter_anisotropic");e.texParameterf(h,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,r.getMaxAnisotropy())),i.get(l).__currentAnisotropy=l.anisotropy}}}function je(h,l){let O=!1;h.__webglInit===void 0&&(h.__webglInit=!0,l.addEventListener("dispose",R),C(l));const Q=l.source;let $=A.get(Q);$===void 0&&($={},A.set(Q,$));const ne=K(l);if(ne!==h.__cacheKey){$[ne]===void 0&&($[ne]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,O=!0),$[ne].usedTimes++;const re=$[h.__cacheKey];re!==void 0&&($[h.__cacheKey].usedTimes--,re.usedTimes===0&&G(l)),h.__cacheKey=ne,h.__webglTexture=$[ne].texture}return O}function Ge(h,l,O){return Math.floor(Math.floor(h/O)/l)}function mt(h,l,O,Q){const ne=h.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,O,Q,l.data);else{ne.sort((ve,x)=>ve.start-x.start);let re=0;for(let ve=1;ve<ne.length;ve++){const x=ne[re],z=ne[ve],J=x.start+x.count,te=Ge(z.start,l.width,4),le=Ge(x.start,l.width,4);z.start<=J+1&&te===le&&Ge(z.start+z.count-1,l.width,4)===te?x.count=Math.max(x.count,z.start+z.count-x.start):(++re,ne[re]=z)}ne.length=re+1;const X=t.getParameter(e.UNPACK_ROW_LENGTH),q=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let ve=0,x=ne.length;ve<x;ve++){const z=ne[ve],J=Math.floor(z.start/4),te=Math.ceil(z.count/4),le=J%l.width,fe=Math.floor(J/l.width),we=te,j=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(e.TEXTURE_2D,0,le,fe,we,j,O,Q,l.data)}h.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,X),t.pixelStorei(e.UNPACK_SKIP_PIXELS,q),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function rt(h,l,O){let Q=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(Q=e.TEXTURE_3D);const $=je(h,l),ne=l.source;t.bindTexture(Q,h.__webglTexture,e.TEXTURE0+O);const re=i.get(ne);if(ne.version!==re.__version||$===!0){if(t.activeTexture(e.TEXTURE0+O),(typeof ImageBitmap<"u"&&l.image instanceof ImageBitmap)===!1){const j=at.getPrimaries(at.workingColorSpace),Ue=l.colorSpace===sn?null:at.getPrimaries(l.colorSpace),Te=l.colorSpace===sn||j===Ue?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment);let q=S(l.image,!1,r.maxTextureSize);q=Pe(l,q);const ie=o.convert(l.format,l.colorSpace),ve=o.convert(l.type);let x=s(l.internalFormat,ie,ve,l.normalized,l.colorSpace,l.isVideoTexture);Qe(Q,l);let z;const J=l.mipmaps,te=l.isVideoTexture!==!0,le=re.__version===void 0||$===!0,fe=ne.dataReady,we=d(l,q);if(l.isDepthTexture)x=a(l.format===Zt,l.type),le&&(te?t.texStorage2D(e.TEXTURE_2D,1,x,q.width,q.height):t.texImage2D(e.TEXTURE_2D,0,x,q.width,q.height,0,ie,ve,null));else if(l.isDataTexture)if(J.length>0){te&&le&&t.texStorage2D(e.TEXTURE_2D,we,x,J[0].width,J[0].height);for(let j=0,Ue=J.length;j<Ue;j++)z=J[j],te?fe&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,z.width,z.height,ie,ve,z.data):t.texImage2D(e.TEXTURE_2D,j,x,z.width,z.height,0,ie,ve,z.data);l.generateMipmaps=!1}else te?(le&&t.texStorage2D(e.TEXTURE_2D,we,x,q.width,q.height),fe&&mt(l,q,ie,ve)):t.texImage2D(e.TEXTURE_2D,0,x,q.width,q.height,0,ie,ve,q.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){te&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,we,x,J[0].width,J[0].height,q.depth);for(let j=0,Ue=J.length;j<Ue;j++)if(z=J[j],l.format!==Qt)if(ie!==null)if(te){if(fe)if(l.layerUpdates.size>0){const Te=fa(z.width,z.height,l.format,l.type);for(const ue of l.layerUpdates){const Ne=z.data.subarray(ue*Te/z.data.BYTES_PER_ELEMENT,(ue+1)*Te/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,ue,z.width,z.height,1,ie,Ne)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,z.width,z.height,q.depth,ie,z.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,x,z.width,z.height,q.depth,0,z.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?fe&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,z.width,z.height,q.depth,ie,ve,z.data):t.texImage3D(e.TEXTURE_2D_ARRAY,j,x,z.width,z.height,q.depth,0,ie,ve,z.data);l.layerUpdates.size>0&&l.clearLayerUpdates()}else{te&&le&&t.texStorage2D(e.TEXTURE_2D,we,x,J[0].width,J[0].height);for(let j=0,Ue=J.length;j<Ue;j++)z=J[j],l.format!==Qt?ie!==null?te?fe&&t.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,z.width,z.height,ie,z.data):t.compressedTexImage2D(e.TEXTURE_2D,j,x,z.width,z.height,0,z.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?fe&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,z.width,z.height,ie,ve,z.data):t.texImage2D(e.TEXTURE_2D,j,x,z.width,z.height,0,ie,ve,z.data)}else if(l.isDataArrayTexture)if(te){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,we,x,q.width,q.height,q.depth),fe)if(l.layerUpdates.size>0){const j=fa(q.width,q.height,l.format,l.type);for(const Ue of l.layerUpdates){const Te=q.data.subarray(Ue*j/q.data.BYTES_PER_ELEMENT,(Ue+1)*j/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ue,q.width,q.height,1,ie,ve,Te)}l.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ie,ve,q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,x,q.width,q.height,q.depth,0,ie,ve,q.data);else if(l.isData3DTexture)te?(le&&t.texStorage3D(e.TEXTURE_3D,we,x,q.width,q.height,q.depth),fe&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ie,ve,q.data)):t.texImage3D(e.TEXTURE_3D,0,x,q.width,q.height,q.depth,0,ie,ve,q.data);else if(l.isFramebufferTexture){if(le)if(te)t.texStorage2D(e.TEXTURE_2D,we,x,q.width,q.height);else{let j=q.width,Ue=q.height;for(let Te=0;Te<we;Te++)t.texImage2D(e.TEXTURE_2D,Te,x,j,Ue,0,ie,ve,null),j>>=1,Ue>>=1}}else if(l.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const j=e.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==j){j.appendChild(q),w.add(l),j.onpaint=Ne=>{const st=Ne.changedElements;for(const Nt of w)st.includes(Nt.image)&&(Nt.needsUpdate=!0)},j.requestPaint();return}let Ue;try{Ue=j.getElementImageDefaultSize(q)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;j.requestPaint();return}const Te=Math.ceil(Ue.width),ue=Math.ceil(Ue.height);if(Te===0||ue===0)return;(le||h.__width!==Te||h.__height!==ue)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Te,ue,0,e.RGBA,e.UNSIGNED_BYTE,null),h.__width=Te,h.__height=ue),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,q,{width:Te,height:ue}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(J.length>0){if(te&&le){const j=De(J[0]);t.texStorage2D(e.TEXTURE_2D,we,x,j.width,j.height)}for(let j=0,Ue=J.length;j<Ue;j++)z=J[j],te?fe&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ie,ve,z):t.texImage2D(e.TEXTURE_2D,j,x,ie,ve,z);l.generateMipmaps=!1}else if(te){if(le){const j=De(q);t.texStorage2D(e.TEXTURE_2D,we,x,j.width,j.height)}fe&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,ve,q)}else t.texImage2D(e.TEXTURE_2D,0,x,ie,ve,q);F(l)&&l.mipmapsAutoUpdate===!0&&L(Q),re.__version=ne.version,l.onUpdate&&l.onUpdate(l)}h.__version=l.version}function bt(h,l,O){if(l.image.length!==6)return;const Q=je(h,l),$=l.source;t.bindTexture(e.TEXTURE_CUBE_MAP,h.__webglTexture,e.TEXTURE0+O);const ne=i.get($);if($.version!==ne.__version||Q===!0){t.activeTexture(e.TEXTURE0+O);const re=at.getPrimaries(at.workingColorSpace),X=l.colorSpace===sn?null:at.getPrimaries(l.colorSpace),q=l.colorSpace===sn||re===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const ie=l.isCompressedTexture||l.image[0].isCompressedTexture,ve=l.image[0]&&l.image[0].isDataTexture,x=[];for(let ue=0;ue<6;ue++)!ie&&!ve?x[ue]=S(l.image[ue],!0,r.maxCubemapSize):x[ue]=ve?l.image[ue].image:l.image[ue],x[ue]=Pe(l,x[ue]);const z=x[0],J=o.convert(l.format,l.colorSpace),te=o.convert(l.type);let le=s(l.internalFormat,J,te,l.normalized,l.colorSpace);const fe=l.isVideoTexture!==!0,we=ne.__version===void 0||Q===!0,j=$.dataReady;let Ue=d(l,z);Qe(e.TEXTURE_CUBE_MAP,l);let Te;if(l.isDepthTexture){if(le=a(l.format===Zt,l.type),we)if(fe)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,z.width,z.height);else for(let ue=0;ue<6;ue++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,z.width,z.height,0,J,te,null)}else if(ie){fe&&we&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ue,le,z.width,z.height);for(let ue=0;ue<6;ue++){Te=x[ue].mipmaps;for(let Ne=0;Ne<Te.length;Ne++){const st=Te[Ne];l.format!==Qt?J!==null?fe?j&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,0,0,st.width,st.height,J,st.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,le,st.width,st.height,0,st.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,0,0,st.width,st.height,J,te,st.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,le,st.width,st.height,0,J,te,st.data)}}}else{if(Te=l.mipmaps,fe&&we){Te.length>0&&Ue++;const ue=De(x[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ue,le,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ve){fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,x[ue].width,x[ue].height,J,te,x[ue].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,x[ue].width,x[ue].height,0,J,te,x[ue].data);for(let Ne=0;Ne<Te.length;Ne++){const Nt=Te[Ne].image[ue].image;fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,0,0,Nt.width,Nt.height,J,te,Nt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,le,Nt.width,Nt.height,0,J,te,Nt.data)}}else{fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,J,te,x[ue]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,J,te,x[ue]);for(let Ne=0;Ne<Te.length;Ne++){const st=Te[Ne];fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,0,0,J,te,st.image[ue]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,le,J,te,st.image[ue])}}}F(l)&&l.mipmapsAutoUpdate===!0&&L(e.TEXTURE_CUBE_MAP),ne.__version=$.version,l.onUpdate&&l.onUpdate(l)}h.__version=l.version}function et(h,l,O,Q,$,ne){const re=o.convert(O.format,O.colorSpace),X=o.convert(O.type),q=s(O.internalFormat,re,X,O.normalized,O.colorSpace),ie=i.get(l),ve=i.get(O);if(ve.__renderTarget=l,!ie.__hasExternalTextures){const x=Math.max(1,l.width>>ne),z=Math.max(1,l.height>>ne);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,ne,q,x,z,l.depth,0,re,X,null):t.texImage2D($,ne,q,x,z,0,re,X,null)}t.bindFramebuffer(e.FRAMEBUFFER,h),ae(l)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,$,ve.__webglTexture,0,nt(l)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,$,ve.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ut(h,l,O){if(e.bindRenderbuffer(e.RENDERBUFFER,h),l.depthBuffer){const Q=l.depthTexture,$=Q&&Q.isDepthTexture?Q.type:null,ne=a(l.stencilBuffer,$),re=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(l)?M.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(l),ne,l.width,l.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(l),ne,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,ne,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,h)}else{const Q=l.textures;for(let $=0;$<Q.length;$++){const ne=Q[$],re=o.convert(ne.format,ne.colorSpace),X=o.convert(ne.type),q=s(ne.internalFormat,re,X,ne.normalized,ne.colorSpace);ae(l)?M.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(l),q,l.width,l.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(l),q,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,q,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _t(h,l,O){const Q=l.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,h),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(l.depthTexture);$.__renderTarget=l;const ne=Q?l.depthTexture.image[0]:l.depthTexture.image;(!$.__webglTexture||ne.width!==l.width||ne.height!==l.height)&&(ne.width=l.width,ne.height=l.height,l.depthTexture.needsUpdate=!0),Q?he(l.depthTexture,0):ce(l.depthTexture,0);const re=$.__webglTexture,X=nt(l),q=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+O:e.TEXTURE_2D,ie=l.depthTexture.format===Zt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(l.depthTexture.format===un)ae(l)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,q,re,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,ie,q,re,0);else if(l.depthTexture.format===Zt)ae(l)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,q,re,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,ie,q,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(h){const l=i.get(h),O=h.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==h.depthTexture){const Q=h.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),Q){const $=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,Q.removeEventListener("dispose",$)};Q.addEventListener("dispose",$),l.__depthDisposeCallback=$}l.__boundDepthTexture=Q}if(h.depthTexture&&!l.__autoAllocateDepthBuffer)if(O)for(let Q=0;Q<6;Q++)_t(l.__webglFramebuffer[Q],h,Q);else h.texture.mipmaps.length>0?_t(l.__webglFramebuffer[0],h,0):_t(l.__webglFramebuffer,h,0);else if(O){l.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[Q]),l.__webglDepthbuffer[Q]===void 0)l.__webglDepthbuffer[Q]=e.createRenderbuffer(),Ut(l.__webglDepthbuffer[Q],h,!1);else{const $=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=l.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ne)}}else if(h.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),Ut(l.__webglDepthbuffer,h,!1);else{const $=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ct(h,l,O){const Q=i.get(h);l!==void 0&&et(Q.__webglFramebuffer,h,h.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&At(h)}function Pt(h){const l=h.texture,O=i.get(h),Q=i.get(l);h.addEventListener("dispose",I),C(h);const $=h.textures,ne=h.isWebGLCubeRenderTarget===!0,re=$.length>1;if(re||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=l.version,f.memory.textures++),ne){O.__webglFramebuffer=[];for(let X=0;X<6;X++)if(l.mipmaps.length>0){O.__webglFramebuffer[X]=[];for(let q=0;q<l.mipmaps.length;q++)O.__webglFramebuffer[X][q]=e.createFramebuffer()}else O.__webglFramebuffer[X]=e.createFramebuffer()}else{if(l.mipmaps.length>0){O.__webglFramebuffer=[];for(let X=0;X<l.mipmaps.length;X++)O.__webglFramebuffer[X]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(re)for(let X=0,q=$.length;X<q;X++){const ie=i.get($[X]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),f.memory.textures++)}if(h.samples>0&&ae(h)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let X=0;X<$.length;X++){const q=$[X];O.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[X]);const ie=o.convert(q.format,q.colorSpace),ve=o.convert(q.type),x=s(q.internalFormat,ie,ve,q.normalized,q.colorSpace,h.isXRRenderTarget===!0),z=nt(h);e.renderbufferStorageMultisample(e.RENDERBUFFER,z,x,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,O.__webglColorRenderbuffer[X])}e.bindRenderbuffer(e.RENDERBUFFER,null),h.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),Ut(O.__webglDepthRenderbuffer,h,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),Qe(e.TEXTURE_CUBE_MAP,l);for(let X=0;X<6;X++)if(l.mipmaps.length>0)for(let q=0;q<l.mipmaps.length;q++)et(O.__webglFramebuffer[X][q],h,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,q);else et(O.__webglFramebuffer[X],h,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);F(l)?L(e.TEXTURE_CUBE_MAP):l.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),t.unbindTexture()}else if(re){for(let X=0,q=$.length;X<q;X++){const ie=$[X],ve=i.get(ie);let x=e.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(x=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(x,ve.__webglTexture),Qe(x,ie),et(O.__webglFramebuffer,h,ie,e.COLOR_ATTACHMENT0+X,x,0),F(ie)&&L(x)}t.unbindTexture()}else{let X=e.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(X=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(X,Q.__webglTexture),Qe(X,l),l.mipmaps.length>0)for(let q=0;q<l.mipmaps.length;q++)et(O.__webglFramebuffer[q],h,l,e.COLOR_ATTACHMENT0,X,q);else et(O.__webglFramebuffer,h,l,e.COLOR_ATTACHMENT0,X,0);F(l)?L(X):l.mipmaps.length>0&&e.texParameteri(X,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),t.unbindTexture()}h.depthBuffer&&At(h)}function D(h){const l=h.textures;for(let O=0,Q=l.length;O<Q;O++){const $=l[O];if(F($)&&$.mipmapsAutoUpdate===!0){const ne=N(h),re=i.get($).__webglTexture;t.bindTexture(ne,re),L(ne),t.unbindTexture()}}}const wt=[];function tt(h){if(h.samples>0){if(ae(h)===!1){const l=h.textures,O=h.width,Q=h.height;let $=e.COLOR_BUFFER_BIT;const ne=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(h),X=l.length>1;if(X)for(let ie=0;ie<l.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),h.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ie=0;ie<l.length;ie++){if(h.resolveDepthBuffer&&(h.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const ve=i.get(l[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ve,0)}e.blitFramebuffer(0,0,O,Q,0,0,O,Q,$,e.NEAREST),m===!0&&(wt.length=0,wt.push(e.COLOR_ATTACHMENT0+ie),h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&wt.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let ie=0;ie<l.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const ve=i.get(l[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,ve,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&m){const l=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function nt(h){return Math.min(r.maxSamples,h.samples)}function ae(h){const l=i.get(h);return h.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function lt(h){const l=f.render.frame;T.get(h)!==l&&(T.set(h,l),h.update())}function Pe(h,l){const O=h.colorSpace,Q=h.format,$=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||O!==tr&&O!==sn&&(at.getTransfer(O)===$e?(Q!==Qt||$!==Vt)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",O)),l}function De(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(b.width=h.naturalWidth||h.width,b.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(b.width=h.displayWidth,b.height=h.displayHeight):(b.width=h.width,b.height=h.height),b}this.allocateTextureUnit=Fe,this.resetTextureUnits=ee,this.getTextureUnits=_e,this.setTextureUnits=xe,this.setTexture2D=ce,this.setTexture2DArray=ge,this.setTexture3D=Ae,this.setTextureCube=he,this.rebindTextures=Ct,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ae,this.dispose=k}function Wu(e,n){function t(i,r=sn){let o;const f=at.getTransfer(r);if(i===Vt)return e.UNSIGNED_BYTE;if(i===Qa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ja)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Po)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===wo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lo)return e.BYTE;if(i===Do)return e.SHORT;if(i===Fn)return e.UNSIGNED_SHORT;if(i===nr)return e.INT;if(i===rn)return e.UNSIGNED_INT;if(i===Wt)return e.FLOAT;if(i===Kt)return e.HALF_FLOAT;if(i===Uo)return e.ALPHA;if(i===No)return e.RGB;if(i===Qt)return e.RGBA;if(i===un)return e.DEPTH_COMPONENT;if(i===Zt)return e.DEPTH_STENCIL;if(i===Io)return e.RED;if(i===Za)return e.RED_INTEGER;if(i===fn)return e.RG;if(i===$a)return e.RG_INTEGER;if(i===Ka)return e.RGBA_INTEGER;if(i===$n||i===Zn||i===Qn||i===Jn)if(f===$e)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===$n)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===$n)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ii||i===yi||i===Fi||i===Oi)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ii)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yi)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fi)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oi)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bi||i===Gi||i===Hi||i===Vi||i===Wi||i===oi||i===ki)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Bi||i===Gi)return f===$e?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Hi)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vi)return o.COMPRESSED_R11_EAC;if(i===Wi)return o.COMPRESSED_SIGNED_R11_EAC;if(i===oi)return o.COMPRESSED_RG11_EAC;if(i===ki)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zi||i===Xi||i===qi||i===Yi||i===Ki||i===$i||i===Zi||i===Qi||i===Ji||i===ji||i===ea||i===ta||i===na||i===ia)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===zi)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xi)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qi)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yi)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ki)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$i)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zi)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qi)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ji)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ji)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ea)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ta)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===na)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ia)return f===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===aa||i===ra||i===oa)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===aa)return f===$e?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ra)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sa||i===la||i===si||i===ca)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===sa)return o.COMPRESSED_RED_RGTC1_EXT;if(i===la)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===si)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ca)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const ku=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Xu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new er(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new nn({vertexShader:ku,fragmentShader:zu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qu extends uo{constructor(n,t){super();const i=this;let r=null,o=1,f=null,M="local-floor",m=1,b=null,T=null,w=null,_=null,A=null,E=null;const y=typeof XRWebGLBinding<"u",p=new Xu,u={},S=t.getContextAttributes();let F=null,L=null;const N=[],s=[],a=new Et;let d=null,C=null;const v=new wn;v.viewport=new St;const R=new wn;R.viewport=new St;const I=[v,R],g=new po;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=N[K];return ce===void 0&&(ce=new Kn,N[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=N[K];return ce===void 0&&(ce=new Kn,N[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=N[K];return ce===void 0&&(ce=new Kn,N[K]=ce),ce.getHandSpace()};function V(K){const ce=s.indexOf(K.inputSource);if(ce===-1)return;const ge=N[ce];ge!==void 0&&(ge.update(K.inputSource,K.frame,b||f),ge.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Z);for(let K=0;K<N.length;K++){const ce=s[K];ce!==null&&(s[K]=null,N[K].disconnect(ce))}U=null,k=null,p.reset();for(const K in u)delete u[K];if(n.setRenderTarget(F),A=null,_=null,w=null,r=null,L=null,Fe.stop(),i.isPresenting=!1,n.setPixelRatio(d),n.setSize(a.width,a.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){M=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return b||f},this.setReferenceSpace=function(K){b=K},this.getBaseLayer=function(){return _!==null?_:A},this.getBinding=function(){return w===null&&y&&(w=new XRWebGLBinding(r,t)),w},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(F=n.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Z),S.xrCompatible!==!0&&await t.makeXRCompatible(),d=n.getPixelRatio(),n.getSize(a),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ae=null,he=null;S.depth&&(he=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=S.stencil?Zt:un,Ae=S.stencil?dn:rn);const Oe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:o};w=this.getBinding(),_=w.createProjectionLayer(Oe),r.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),L=new zt(_.textureWidth,_.textureHeight,{format:Qt,type:Vt,depthTexture:new Tn(_.textureWidth,_.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:S.stencil,colorSpace:n.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const ge={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:o};A=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:A}),n.setPixelRatio(1),n.setSize(A.framebufferWidth,A.framebufferHeight,!1),L=new zt(A.framebufferWidth,A.framebufferHeight,{format:Qt,type:Vt,colorSpace:n.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),b=null,f=await r.requestReferenceSpace(M),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(K){for(let ce=0;ce<K.removed.length;ce++){const ge=K.removed[ce],Ae=s.indexOf(ge);Ae>=0&&(s[Ae]=null,N[Ae].disconnect(ge))}for(let ce=0;ce<K.added.length;ce++){const ge=K.added[ce];let Ae=s.indexOf(ge);if(Ae===-1){for(let Oe=0;Oe<N.length;Oe++)if(Oe>=s.length){s.push(ge),Ae=Oe;break}else if(s[Oe]===null){s[Oe]=ge,Ae=Oe;break}if(Ae===-1)break}const he=N[Ae];he&&he.connect(ge)}}function Y(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ce=K.near,ge=K.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),g.near=R.near=v.near=ce,g.far=R.far=v.far=ge,(U!==g.near||k!==g.far)&&(r.updateRenderState({depthNear:g.near,depthFar:g.far}),U=g.near,k=g.far),g.layers.mask=K.layers.mask|6,v.layers.mask=g.layers.mask&-5,R.layers.mask=g.layers.mask&-3;const Ae=K.parent,he=g.cameras;Y(g,Ae);for(let Oe=0;Oe<he.length;Oe++)Y(he[Oe],Ae);g.projectionMatrix.copy(v.projectionMatrix),g.projectionMatrixInverse.copy(v.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),ee(K,g,Ae)};function ee(K,ce,ge){ge===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(ge.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ho*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(_===null&&A===null))return m},this.setFoveation=function(K){m=K,_!==null&&(_.fixedFoveation=K),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(g)},this.getCameraTexture=function(K){return u[K]};let _e=null;function xe(K,ce){if(T=ce.getViewerPose(b||f),E=ce,T!==null){const ge=T.views;A!==null&&(n.setRenderTargetFramebuffer(L,A.framebuffer),n.setRenderTarget(L));let Ae=!1;ge.length!==g.cameras.length&&(g.cameras.length=0,Ae=!0);for(let Ce=0;Ce<ge.length;Ce++){const Qe=ge[Ce];let je=null;if(A!==null)je=A.getViewport(Qe);else{const mt=w.getViewSubImage(_,Qe);je=mt.viewport,Ce===0&&(n.setRenderTargetTextures(L,mt.colorTexture,mt.depthStencilTexture),n.setRenderTarget(L))}let Ge=I[Ce];Ge===void 0&&(Ge=new wn,Ge.layers.enable(Ce),Ge.viewport=new St,I[Ce]=Ge),Ge.matrix.fromArray(Qe.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Qe.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(je.x,je.y,je.width,je.height),Ce===0&&(g.matrix.copy(Ge.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),Ae===!0&&g.cameras.push(Ge)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){w=i.getBinding();const Ce=w.getDepthInformation(ge[0]);Ce&&Ce.isValid&&Ce.texture&&p.init(Ce,r.renderState)}if(he&&he.includes("camera-access")&&y){n.state.unbindTexture(),w=i.getBinding();for(let Ce=0;Ce<ge.length;Ce++){const Qe=ge[Ce].camera;if(Qe){let je=u[Qe];je||(je=new er,u[Qe]=je);const Ge=w.getCameraImage(Qe);je.sourceTexture=Ge}}}}for(let ge=0;ge<N.length;ge++){const Ae=s[ge],he=N[ge];Ae!==null&&he!==void 0&&he.update(Ae,ce,b||f)}_e&&_e(K,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),E=null}const Fe=new pr;Fe.setAnimationLoop(xe),this.setAnimationLoop=function(K){_e=K},this.dispose=function(){}}}const Yu=new Yt,Rr=new We;Rr.set(-1,0,0,0,1,0,0,0,1);function Ku(e,n){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,ja(e)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,S,F,L){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?o(p,u):u.isMeshLambertMaterial?(o(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(o(p,u),w(p,u)):u.isMeshPhongMaterial?(o(p,u),T(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(o(p,u),_(p,u),u.isMeshPhysicalMaterial&&A(p,u,L)):u.isMeshMatcapMaterial?(o(p,u),E(p,u)):u.isMeshDepthMaterial?o(p,u):u.isMeshDistanceMaterial?(o(p,u),y(p,u)):u.isMeshNormalMaterial?o(p,u):u.isLineBasicMaterial?(f(p,u),u.isLineDashedMaterial&&M(p,u)):u.isPointsMaterial?m(p,u,S,F):u.isSpriteMaterial?b(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Rt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Rt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const S=n.get(u),F=S.envMap,L=S.envMapRotation;F&&(p.envMap.value=F,p.envMapRotation.value.setFromMatrix4(Yu.makeRotationFromEuler(L)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rr),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function f(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function M(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function m(p,u,S,F){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*S,p.scale.value=F*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function b(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function T(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function w(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function _(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function A(p,u,S){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Rt&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function E(p,u){u.matcap&&(p.matcap.value=u.matcap)}function y(p,u){const S=n.get(u).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $u(e,n,t,i){let r={},o={};function f(S,F){const L=F.program;i.uniformBlockBinding(S,L,r[S.id])}function M(S,F){let L=r[S.id];L===void 0&&(E(S),L=m(S),r[S.id]=L,S.addEventListener("dispose",p));const N=F.program;i.updateUBOMapping(S,N);const s=n.render.frame;o[S.id]!==s&&(b(S),o[S.id]=s)}function m(S){const F=e.createBuffer(),L=S.__size,N=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,F),e.bufferData(e.UNIFORM_BUFFER,L,N),e.bindBuffer(e.UNIFORM_BUFFER,null),F}function b(S){const F=r[S.id],L=S.uniforms,N=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,F);for(let s=0,a=L.length;s<a;s++){const d=L[s];if(Array.isArray(d))for(let C=0,v=d.length;C<v;C++)T(d[C],s,C,N);else T(d,s,0,N)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function T(S,F,L,N){if(_(S,F,L,N)===!0){const s=S.__offset,a=S.value;if(Array.isArray(a)){let d=0;for(let C=0;C<a.length;C++){const v=a[C],R=y(v,!0);w(v,S.__data,d),d+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else w(a,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,s,S.__data)}}function w(S,F,L){typeof S=="number"||typeof S=="boolean"?F[L]=S:S.isMatrix3?(F[L]=S.elements[0],F[L+1]=S.elements[1],F[L+2]=S.elements[2],F[L+3]=0,F[L+4]=S.elements[3],F[L+5]=S.elements[4],F[L+6]=S.elements[5],F[L+7]=0,F[L+8]=S.elements[6],F[L+9]=S.elements[7],F[L+10]=S.elements[8],F[L+11]=0):ArrayBuffer.isView(S)?F.set(S.subarray(0,F.length-L),L):S.toArray(F,L)}function _(S,F,L,N){const s=S.value,a=F+"_"+L;if(Array.isArray(s)){N[a]===void 0&&(N[a]=[]);const d=N[a];let C=!1;for(let v=0;v<s.length;v++)A(s[v],d,v)===!0&&(C=!0);return C}return A(s,N,a)}function A(S,F,L){if(F[L]===void 0)return typeof S=="number"||typeof S=="boolean"?F[L]=S:ArrayBuffer.isView(S)?F[L]=S.slice():F[L]=S.clone(),!0;{const N=F[L];if(typeof S=="number"||typeof S=="boolean"){if(N!==S)return F[L]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(N.equals(S)===!1)return N.copy(S),!0}}return!1}function E(S){const F=S.uniforms;let L=0;const N=16;for(let a=0,d=F.length;a<d;a++){const C=Array.isArray(F[a])?F[a]:[F[a]];for(let v=0,R=C.length;v<R;v++){const I=C[v],g=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(F[a])||Array.isArray(I.value);let k=L;for(let G=0,Z=g.length;G<Z;G++){const Y=g[G],ee=y(Y,U),_e=L%N,xe=_e%ee.boundary,Fe=_e+xe;L+=xe,Fe!==0&&N-Fe<ee.storage&&(L+=N-Fe),G===0&&(k=L),L+=ee.storage}const V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((L-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}const s=L%N;return s>0&&(L+=N-s),S.__size=L,S.__cache={},this}function y(S,F){const L={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(L.boundary=4,L.storage=4):S.isVector2?(L.boundary=8,L.storage=8):S.isVector3||S.isColor?(L.boundary=16,L.storage=12):S.isVector4?(L.boundary=16,L.storage=16):S.isMatrix3?(L.boundary=16,L.storage=48):S.isMatrix4?(L.boundary=16,L.storage=64):S.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(L.boundary=16,L.storage=S.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",S),F===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function p(S){const F=S.target;F.removeEventListener("dispose",p),e.deleteBuffer(r[F.id]),delete r[F.id],delete o[F.id]}function u(){for(const S in r)e.deleteBuffer(r[S]);r={},o={}}return{bind:f,update:M,dispose:u}}const Zu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bt=null;function Qu(){return Bt===null&&(Bt=new mo(Zu,16,16,fn,Kt),Bt.name="DFG_LUT",Bt.minFilter=Ft,Bt.magFilter=Ft,Bt.wrapS=ai,Bt.wrapT=ai,Bt.generateMipmaps=!1,Bt.needsUpdate=!0),Bt}class od{constructor(n={}){const{canvas:t=Ur(),context:i=null,depth:r=!0,stencil:o=!1,alpha:f=!1,antialias:M=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:b=!1,powerPreference:T="default",failIfMajorPerformanceCaveat:w=!1,reversedDepthBuffer:_=!1,outputBufferType:A=Vt}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=f;const y=A,p=new Set([Ka,$a,Za]),u=new Set([Vt,rn,Fn,dn,Qa,Ja]),S=new Uint32Array(4),F=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]};let N=null,s=null;const a=[],d=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1,I=null,g=null,U=null,k=null;this._outputColorSpace=Ba;let V=0,G=0,Z=null,Y=-1,ee=null;const _e=new St,xe=new St;let Fe=null;const K=new Ze(0);let ce=0,ge=t.width,Ae=t.height,he=1,Oe=null,ht=null;const Ce=new St(0,0,ge,Ae),Qe=new St(0,0,ge,Ae);let je=!1;const Ge=new Ga,mt=new Ir;let rt=!1,bt=!1;const et=new Yt,Ut=new ye,_t=new St,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Pt(){return Z===null?he:1}let D=i;function wt(c,P){return t.getContext(c,P)}let tt,nt,ae,lt,Pe,De,h,l,O,Q,$,ne,re,X,q,ie,ve,x,z,J,te,le,fe;try{const c={alpha:!0,depth:r,stencil:o,antialias:M,premultipliedAlpha:m,preserveDrawingBuffer:b,powerPreference:T,failIfMajorPerformanceCaveat:w};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nr}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){const P="webgl2";if(D=wt(P,c),D===null)throw wt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(c){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),it("WebGLRenderer: "+c.message),c}function we(){tt=new ef(D),tt.init(),te=new Wu(D,tt),nt=new kc(D,tt,n,te),ae=new Hu(D,tt),nt.reversedDepthBuffer&&_&&ae.buffers.depth.setReversed(!0),g=D.createFramebuffer(),U=D.createFramebuffer(),k=D.createFramebuffer(),lt=new af(D),Pe=new bu,De=new Vu(D,tt,ae,Pe,nt,te,lt),h=new jc(v),l=new ts(D),le=new Vc(D,l),O=new tf(D,l,lt,le),Q=new of(D,O,l,le,lt),x=new rf(D,nt,De),q=new zc(Pe),$=new Au(v,h,tt,nt,le,q),ne=new Ku(v,Pe),re=new Pu,X=new Iu(tt),ve=new Hc(v,h,ae,Q,E,m),ie=new Gu(v,Q,nt),fe=new $u(D,lt,nt,ae),z=new Wc(D,tt,lt),J=new nf(D,tt,lt),lt.programs=$.programs,v.capabilities=nt,v.extensions=tt,v.properties=Pe,v.renderLists=re,v.shadowMap=ie,v.state=ae,v.info=lt}y!==Vt&&(C=new lf(y,t.width,t.height,M,r,o));const j=new qu(v,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const c=tt.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=tt.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(c){c===void 0||c===he||(he=c,this.setSize(ge,Ae,!1))},this.getSize=function(c){return c.set(ge,Ae)},this.setSize=function(c,P,W=!0){if(j.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=c,Ae=P,t.width=Math.floor(c*he),t.height=Math.floor(P*he),W===!0&&(t.style.width=c+"px",t.style.height=P+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,c,P)},this.getDrawingBufferSize=function(c){return c.set(ge*he,Ae*he).floor()},this.setDrawingBufferSize=function(c,P,W){ge=c,Ae=P,he=W,t.width=Math.floor(c*W),t.height=Math.floor(P*W),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,c,P)},this.setEffects=function(c){if(y===Vt){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(c){for(let P=0;P<c.length;P++)if(c[P].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(c||[])},this.getCurrentViewport=function(c){return c.copy(_e)},this.getViewport=function(c){return c.copy(Ce)},this.setViewport=function(c,P,W,B){c.isVector4?Ce.set(c.x,c.y,c.z,c.w):Ce.set(c,P,W,B),ae.viewport(_e.copy(Ce).multiplyScalar(Pt()).round())},this.getScissor=function(c){return c.copy(Qe)},this.setScissor=function(c,P,W,B){c.isVector4?Qe.set(c.x,c.y,c.z,c.w):Qe.set(c,P,W,B),ae.scissor(xe.copy(Qe).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(c){ae.setScissorTest(je=c)},this.setOpaqueSort=function(c){Oe=c},this.setTransparentSort=function(c){ht=c},this.getClearColor=function(c){return c.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(c=!0,P=!0,W=!0){let B=0;if(c){let H=!1;if(Z!==null){const oe=Z.texture.format;H=p.has(oe)}if(H){const oe=Z.texture.type,Se=u.has(oe),se=ve.getClearColor(),me=ve.getClearAlpha(),be=se.r,Le=se.g,He=se.b;Se?(S[0]=be,S[1]=Le,S[2]=He,S[3]=me,D.clearBufferuiv(D.COLOR,0,S)):(F[0]=be,F[1]=Le,F[2]=He,F[3]=me,D.clearBufferiv(D.COLOR,0,F))}else B|=D.COLOR_BUFFER_BIT}P&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(c){c.setRenderer(this),I=c},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),C!==null&&C.dispose(),ve.dispose(),re.dispose(),X.dispose(),De.dispose(),Pe.dispose(),h.dispose(),Q.dispose(),O.dispose(),le.dispose(),fe.dispose(),$.dispose(),j.dispose(),j.removeEventListener("sessionstart",mi),j.removeEventListener("sessionend",_i),Jt.stop()};function Ue(c){c.preventDefault(),Ai("WebGLRenderer: Context Lost."),R=!0}function Te(){Ai("WebGLRenderer: Context Restored."),R=!1;const c=lt.autoReset,P=ie.enabled,W=ie.autoUpdate,B=ie.needsUpdate,H=ie.type;we(),lt.autoReset=c,ie.enabled=P,ie.autoUpdate=W,ie.needsUpdate=B,ie.type=H}function ue(c){it("WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function Ne(c){const P=c.target;P.removeEventListener("dispose",Ne),st(P)}function st(c){Nt(c),Pe.remove(c)}function Nt(c){const P=Pe.get(c).programs;P!==void 0&&(P.forEach(function(W){$.releaseProgram(W)}),(c.isShaderMaterial||c.isNodeMaterial)&&$.releaseShaderCache(c))}this.renderBufferDirect=function(c,P,W,B,H,oe){P===null&&(P=At);const Se=H.isMesh&&H.matrixWorld.determinantAffine()<0,se=wr(c,P,W,B,H);ae.setMaterial(B,Se);let me=W.index,be=1;if(B.wireframe===!0){if(me=O.getWireframeAttribute(W),me===void 0)return;be=2}const Le=W.drawRange,He=W.attributes.position;let Me=Le.start*be,Be=(Le.start+Le.count)*be;oe!==null&&(Me=Math.max(Me,oe.start*be),Be=Math.min(Be,(oe.start+oe.count)*be)),me!==null?(Me=Math.max(Me,0),Be=Math.min(Be,me.count)):He!=null&&(Me=Math.max(Me,0),Be=Math.min(Be,He.count));const ot=Be-Me;if(ot<0||ot===1/0)return;le.setup(H,B,se,W,me);let Ke,Ye=z;if(me!==null&&(Ke=l.get(me),Ye=J,Ye.setIndex(Ke)),H.isMesh)B.wireframe===!0?(ae.setLineWidth(B.wireframeLinewidth*Pt()),Ye.setMode(D.LINES)):Ye.setMode(D.TRIANGLES);else if(H.isLine){let gt=B.linewidth;gt===void 0&&(gt=1),ae.setLineWidth(gt*Pt()),H.isLineSegments?Ye.setMode(D.LINES):H.isLineLoop?Ye.setMode(D.LINE_LOOP):Ye.setMode(D.LINE_STRIP)}else H.isPoints?Ye.setMode(D.POINTS):H.isSprite&&Ye.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Ye.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const gt=H._multiDrawStarts,Ee=H._multiDrawCounts,xt=H._multiDrawCount,ze=me?l.get(me).bytesPerElement:1,jt=Pe.get(B).currentProgram.getUniforms();for(let vt=0;vt<xt;vt++)jt.setValue(D,"_gl_DrawID",vt),Ye.render(gt[vt]/ze,Ee[vt])}else if(H.isInstancedMesh)Ye.renderInstances(Me,ot,H.count);else if(W.isInstancedBufferGeometry){const gt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,gt);Ye.renderInstances(Me,ot,Ee)}else Ye.render(Me,ot)};function hi(c,P,W,B){I!==null&&c.isNodeMaterial&&I.setObject(B,c),rt===!0&&q.setState(c,W,!1),c.transparent===!0&&c.side===Tt&&c.forceSinglePass===!1?(c.side=Rt,c.needsUpdate=!0,_n(c,P,B),c.side=Mn,c.needsUpdate=!0,_n(c,P,B),c.side=Tt):_n(c,P,B)}this.compile=function(c,P,W=null){W===null&&(W=c),I!==null&&I.renderStart(c,P,W),s=X.get(W),s.init(P),d.push(s),W.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(s.pushLight(H),H.castShadow&&s.pushShadow(H))}),c!==W&&c.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(s.pushLight(H),H.castShadow&&s.pushShadow(H))}),s.setupLights(),I!==null&&I.updateLights(s.state.lightsArray),bt=this.localClippingEnabled,rt=q.init(this.clippingPlanes,bt),rt===!0&&q.setGlobalState(this.clippingPlanes,P),I!==null&&ie.render(s.state.shadowsArray,W,P);const B=new Set;return c.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const oe=H.material;if(oe)if(Array.isArray(oe))for(let Se=0;Se<oe.length;Se++){const se=oe[Se];hi(se,W,P,H),B.add(se)}else hi(oe,W,P,H),B.add(oe)}),s=d.pop(),I!==null&&I.renderEnd(),B},this.compileAsync=function(c,P,W=null){const B=this.compile(c,P,W);return new Promise(H=>{function oe(){if(B.forEach(function(Se){const me=Pe.get(Se).currentProgram;(me===void 0||me.isReady())&&B.delete(Se)}),B.size===0){H(c);return}setTimeout(oe,10)}tt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Xn=null;function Cr(c){Xn&&Xn(c)}function mi(){Jt.stop()}function _i(){Jt.start()}const Jt=new pr;Jt.setAnimationLoop(Cr),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(c){Xn=c,j.setAnimationLoop(c),c===null?Jt.stop():Jt.start()},j.addEventListener("sessionstart",mi),j.addEventListener("sessionend",_i),this.render=function(c,P){if(P!==void 0&&P.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(c,P);const W=j.enabled===!0&&j.isPresenting===!0,B=C!==null&&(Z===null||W)&&C.begin(v,Z);if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(P),P=j.getCamera()),c.isScene===!0&&c.onBeforeRender(v,c,P,Z),s=X.get(c,d.length),s.init(P),s.state.textureUnits=De.getTextureUnits(),d.push(s),et.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?mt.setFromArrayCamera(P):Ge.setFromProjectionMatrix(et,bi,P.reversedDepth),bt=this.localClippingEnabled,rt=q.init(this.clippingPlanes,bt),N=re.get(c,a.length),N.init(),a.push(N),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){const Se=v.xr.getDepthSensingMesh();Se!==null&&qn(Se,P,-1/0,v.sortObjects)}qn(c,P,0,v.sortObjects),N.finish(),I!==null&&I.updateLights(s.state.lightsArray),v.sortObjects===!0&&N.sort(Oe,ht),Ct=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ct&&ve.addToRenderList(N,c),this.info.autoReset===!0&&this.info.reset(),rt===!0&&q.beginShadows();const H=s.state.shadowsArray;if(ie.render(H,c,P),rt===!0&&q.endShadows(),(B&&C.hasRenderPass())===!1){const Se=N.opaque,se=N.transmissive;if(s.setupLights(),P.isArrayCamera){const me=P.cameras;if(se.length>0)for(let be=0,Le=me.length;be<Le;be++){const He=me[be];vi(Se,se,c,He)}Ct&&ve.render(c);for(let be=0,Le=me.length;be<Le;be++){const He=me[be];gi(N,c,He,He.viewport)}}else se.length>0&&vi(Se,se,c,P),Ct&&ve.render(c),gi(N,c,P)}Z!==null&&G===0&&(De.updateMultisampleRenderTarget(Z),De.updateRenderTargetMipmap(Z)),B&&C.end(v),c.isScene===!0&&c.onAfterRender(v,c,P),le.resetDefaultState(),Y=-1,ee=null,d.pop(),d.length>0?(s=d[d.length-1],De.setTextureUnits(s.state.textureUnits),rt===!0&&q.setGlobalState(v.clippingPlanes,s.state.camera)):s=null,a.pop(),a.length>0?N=a[a.length-1]:N=null,I!==null&&I.renderEnd()};function qn(c,P,W,B){if(c.visible===!1)return;if(c.layers.test(P.layers)){if(c.isGroup)W=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(P);else if(c.isLight)s.pushLight(c),c.castShadow&&s.pushShadow(c);else if(c.isSprite){const Se=P.isArrayCamera?mt:Ge;if(!c.frustumCulled||c.intersectsFrustum(Se)){B&&_t.setFromMatrixPosition(c.matrixWorld).applyMatrix4(et);const se=Q.update(c),me=c.material;me.visible&&N.push(c,se,me,W,_t.z,null,P)}}else if(c.isMesh||c.isLine||c.isPoints){const Se=P.isArrayCamera?mt:Ge;if(!c.frustumCulled||c.intersectsFrustum(Se)){const se=Q.update(c),me=c.material;if(B&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),_t.copy(c.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),_t.copy(se.boundingSphere.center)),_t.applyMatrix4(c.matrixWorld).applyMatrix4(et)),Array.isArray(me)){const be=se.groups;for(let Le=0,He=be.length;Le<He;Le++){const Me=be[Le],Be=me[Me.materialIndex];Be&&Be.visible&&N.push(c,se,Be,W,_t.z,Me,P)}}else me.visible&&N.push(c,se,me,W,_t.z,null,P)}}}const oe=c.children;for(let Se=0,se=oe.length;Se<se;Se++)qn(oe[Se],P,W,B)}function gi(c,P,W,B){const{opaque:H,transmissive:oe,transparent:Se}=c;s.setupLightsView(W),rt===!0&&q.setGlobalState(v.clippingPlanes,W),B&&ae.viewport(_e.copy(B)),H.length>0&&Rn(H,P,W),oe.length>0&&Rn(oe,P,W),Se.length>0&&Rn(Se,P,W),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function vi(c,P,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(s.state.transmissionRenderTarget[B.id]===void 0){const Me=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");s.state.transmissionRenderTarget[B.id]=new zt(1,1,{generateMipmaps:!0,type:Me?Kt:Vt,minFilter:cn,samples:Math.max(4,nt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const oe=s.state.transmissionRenderTarget[B.id],Se=B.viewport||_e;oe.setSize(Se.z*v.transmissionResolutionScale,Se.w*v.transmissionResolutionScale);const se=v.getRenderTarget(),me=v.getActiveCubeFace(),be=v.getActiveMipmapLevel();v.setRenderTarget(oe),v.getClearColor(K),ce=v.getClearAlpha(),ce<1&&v.setClearColor(16777215,.5),v.clear(),Ct&&ve.render(W);const Le=v.toneMapping;v.toneMapping=Xt;const He=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),s.setupLightsView(B),rt===!0&&q.setGlobalState(v.clippingPlanes,B),Rn(c,W,B),De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Be=0,ot=P.length;Be<ot;Be++){const Ke=P[Be],{object:Ye,geometry:gt,material:Ee,group:xt}=Ke;if(Ee.side===Tt&&Ye.layers.test(B.layers)){const ze=Ee.side;Ee.side=Rt,Ee.needsUpdate=!0,Si(Ye,W,B,gt,Ee,xt),Ee.side=ze,Ee.needsUpdate=!0,Me=!0}}Me===!0&&(De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe))}v.setRenderTarget(se,me,be),v.setClearColor(K,ce),He!==void 0&&(B.viewport=He),v.toneMapping=Le}function Rn(c,P,W){const B=P.isScene===!0?P.overrideMaterial:null;for(let H=0,oe=c.length;H<oe;H++){const Se=c[H],{object:se,geometry:me,group:be}=Se;let Le=Se.material;Le.allowOverride===!0&&B!==null&&(Le=B),se.layers.test(W.layers)&&Si(se,P,W,me,Le,be)}}function Si(c,P,W,B,H,oe){I!==null&&H.isNodeMaterial&&I.setObject(c,H),c.onBeforeRender(v,P,W,B,H,oe),c.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),H.onBeforeRender(v,P,W,B,c,oe),H.transparent===!0&&H.side===Tt&&H.forceSinglePass===!1?(H.side=Rt,H.needsUpdate=!0,v.renderBufferDirect(W,P,B,H,c,oe),H.side=Mn,H.needsUpdate=!0,v.renderBufferDirect(W,P,B,H,c,oe),H.side=Tt):v.renderBufferDirect(W,P,B,H,c,oe),c.onAfterRender(v,P,W,B,H,oe)}function Ei(c){let P=0;for(const W of c)W.texture!==null&&P++;return P}function _n(c,P,W){P.isScene!==!0&&(P=At);const B=Pe.get(c),H=s.state.lights,oe=s.state.shadowsArray,Se=H.state.version,se=$.getParameters(c,H.state,oe,P,W,s.state.lightProbeGridArray),me=$.getProgramCacheKey(se);let be=B.programs;B.environment=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;const Le=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap;B.envMap=h.get(c.envMap||B.environment,Le),B.envMapRotation=B.environment!==null&&c.envMap===null?P.environmentRotation:c.envMapRotation,be===void 0&&(c.addEventListener("dispose",Ne),be=new Map,B.programs=be,B.programVariants=new Map);let He=be.get(me);if(He!==void 0){if(B.currentProgram===He&&B.lightsStateVersion===Se)return Mi(c,se),He}else se.uniforms=$.getUniforms(c),I!==null&&c.isNodeMaterial&&I.build(c,W,se),c.onBeforeCompile(se,v),He=$.acquireProgram(se,me),be.set(me,He),B.uniforms=se.uniforms;const Me=B.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(Me.clippingPlanes=q.uniform),Mi(c,se),B.needsLights=Dr(c),B.lightsStateVersion=Se,B.needsLights&&(Me.ambientLightColor.value=H.state.ambient,Me.sunLights.value=H.state.sun,Me.sunLightShadows.value=H.state.sunShadow,Me.directionalLights.value=H.state.directional,Me.directionalLightShadows.value=H.state.directionalShadow,Me.spotLights.value=H.state.spot,Me.spotLightShadows.value=H.state.spotShadow,Me.rectAreaLights.value=H.state.rectArea,Me.ltc_1.value=H.state.rectAreaLTC1,Me.ltc_2.value=H.state.rectAreaLTC2,Me.pointLights.value=H.state.point,Me.pointLightShadows.value=H.state.pointShadow,Me.hemisphereLights.value=H.state.hemi,Me.sunShadowMatrix.value=H.state.sunShadowMatrix,Me.sunShadowCascade.value=H.state.sunShadowCascade,Me.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Me.spotLightMatrix.value=H.state.spotLightMatrix,Me.spotLightMap.value=H.state.spotLightMap,Me.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Ei(s.state.lightProbeGridArray),B.currentProgram=He,B.uniformsList=null,He}function Pr(c,P,W,B,H){const oe=Pe.get(c),Se=oe.currentProgram.id+","+B+","+H;let se=oe.programVariants.get(Se);return se===void 0?(se=_n(c,P,W),oe.programVariants.set(Se,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=B,oe.toneMapping=H),se}function xi(c){if(c.uniformsList===null){const P=c.currentProgram.getUniforms();c.uniformsList=In.seqWithValue(P.seq,c.uniforms)}return c.uniformsList}function Mi(c,P){const W=Pe.get(c);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function wr(c,P,W,B,H){P.isScene!==!0&&(P=At),De.resetTextureUnits();const oe=P.fog,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,se=Z===null?v.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:at.workingColorSpace,me=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,be=h.get(B.envMap||Se,me),Le=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Me=!!W.morphAttributes.position,Be=!!W.morphAttributes.normal,ot=!!W.morphAttributes.color;let Ke=Xt;B.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ke=v.toneMapping);const Ye=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gt=Ye!==void 0?Ye.length:0,Ee=Pe.get(B),xt=s.state.lights;if(rt===!0&&(bt===!0||c!==ee)){const Je=c===ee&&B.id===Y;q.setState(B,c,Je)}let ze=!1,jt=!1;B.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==xt.state.version||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==be||B.fog===!0&&Ee.fog!==oe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==q.numPlanes||Ee.numIntersection!==q.numIntersection)||Ee.vertexAlphas!==Le||Ee.vertexTangents!==He||Ee.morphTargets!==Me||Ee.morphNormals!==Be||Ee.morphColors!==ot||Ee.morphTargetsCount!==gt||Ee.numLightProbeGrids!==Ei(s.state.lightProbeGridArray)?ze=!0:(Ee.outputColorSpace!==se||Ee.toneMapping!==Ke)&&(jt=!0):(ze=!0,Ee.__version=B.version);let vt=Ee.currentProgram;(ze===!0||jt===!0)&&(vt=jt===!0?Pr(B,P,H,se,Ke):_n(B,P,H),I&&B.isNodeMaterial&&I.onUpdateProgram(B,vt,Ee));let An=!1,$t=!1,en=!1;const ke=vt.getUniforms(),pt=Ee.uniforms;if(ae.useProgram(vt.program)&&(An=!0,$t=!0,en=!0),B.id!==Y&&(Y=B.id,$t=!0),An||ee!==c){ae.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),ke.setValue(D,"projectionMatrix",c.projectionMatrix),ke.setValue(D,"viewMatrix",c.matrixWorldInverse);const ct=ke.map.cameraPosition;ct!==void 0&&ct.setValue(D,Ut.setFromMatrixPosition(c.matrixWorld)),nt.logarithmicDepthBuffer&&ke.setValue(D,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ke.setValue(D,"isOrthographic",c.isOrthographicCamera===!0),ee!==c&&(ee=c,$t=!0,en=!0)}if(Ee.needsLights&&(xt.state.sunShadowMap.length>0&&ke.setValue(D,"sunShadowMap",xt.state.sunShadowMap,De),xt.state.directionalShadowMap.length>0&&ke.setValue(D,"directionalShadowMap",xt.state.directionalShadowMap,De),xt.state.spotShadowMap.length>0&&ke.setValue(D,"spotShadowMap",xt.state.spotShadowMap,De),xt.state.pointShadowMap.length>0&&ke.setValue(D,"pointShadowMap",xt.state.pointShadowMap,De)),H.isSkinnedMesh){ke.setOptional(D,H,"bindMatrix"),ke.setOptional(D,H,"bindMatrixInverse");const Je=H.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),ke.setValue(D,"boneTexture",Je.boneTexture,De))}H.isBatchedMesh&&(ke.setOptional(D,H,"batchingTexture"),ke.setValue(D,"batchingTexture",H._matricesTexture,De),ke.setOptional(D,H,"batchingIdTexture"),ke.setValue(D,"batchingIdTexture",H._indirectTexture,De),ke.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&ke.setValue(D,"batchingColorTexture",H._colorsTexture,De));const It=W.morphAttributes;if((It.position!==void 0||It.normal!==void 0||It.color!==void 0)&&x.update(H,W,vt),($t||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,ke.setValue(D,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(pt.envMapIntensity.value=P.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=Qu()),$t){if(ke.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ee.needsLights&&Lr(pt,en),oe&&B.fog===!0&&ne.refreshFogUniforms(pt,oe),ne.refreshMaterialUniforms(pt,B,he,Ae,s.state.transmissionRenderTarget[c.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const Je=L;let ct=0;for(const Ot of s.state.lightProbeGridArray)Ot.texture!==null&&(Je.textures[ct]=Ot.texture,Je.min[ct]=Ot.boundingBox.min,Je.max[ct]=Ot.boundingBox.max,Je.resolution[ct]=Ot.resolution,Je.intensity[ct]=Ot.intensity,ct++);for(const Ot in Je)Je[Ot].length=ct;pt.probesSH.value=Je.textures,pt.probesMin.value=Je.min,pt.probesMax.value=Je.max,pt.probesResolution.value=Je.resolution,pt.probesIntensity.value=Je.intensity}In.upload(D,xi(Ee),pt,De)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(In.upload(D,xi(Ee),pt,De),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ke.setValue(D,"center",H.center),ke.setValue(D,"modelViewMatrix",H.modelViewMatrix),ke.setValue(D,"normalMatrix",H.normalMatrix),ke.setValue(D,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){const Je=B.uniformsGroups;for(let ct=0,Ot=Je.length;ct<Ot;ct++){const Ri=Je[ct];fe.update(Ri,vt),fe.bind(Ri,vt)}}return vt}function Lr(c,P){c.ambientLightColor.needsUpdate=P,c.sunLights.needsUpdate=P,c.sunLightShadows.needsUpdate=P,c.directionalLights.needsUpdate=P,c.directionalLightShadows.needsUpdate=P,c.pointLights.needsUpdate=P,c.pointLightShadows.needsUpdate=P,c.spotLights.needsUpdate=P,c.spotLightShadows.needsUpdate=P,c.rectAreaLights.needsUpdate=P,c.hemisphereLights.needsUpdate=P}function Dr(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(c,P,W){const B=Pe.get(c);B.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Pe.get(c.texture).__webglTexture=P,Pe.get(c.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,P){const W=Pe.get(c);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(c,P=0,W=0){Z=c,V=P,G=W;let B=null,H=!1,oe=!1;if(c){const se=Pe.get(c);if(se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(D.FRAMEBUFFER,se.__webglFramebuffer),_e.copy(c.viewport),xe.copy(c.scissor),Fe=c.scissorTest,ae.viewport(_e),ae.scissor(xe),ae.setScissorTest(Fe),Y=-1;return}else if(se.__webglFramebuffer===void 0)De.setupRenderTarget(c);else if(se.__hasExternalTextures)De.rebindTextures(c,Pe.get(c.texture).__webglTexture,Pe.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const Le=c.depthTexture;if(se.__boundDepthTexture!==Le){if(Le!==null&&Pe.has(Le)&&(c.width!==Le.image.width||c.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(c)}}const me=c.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);const be=Pe.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(be[P])?B=be[P][W]:B=be[P],H=!0):c.samples>0&&De.useMultisampledRTT(c)===!1?B=Pe.get(c).__webglMultisampledFramebuffer:Array.isArray(be)?B=be[W]:B=be,_e.copy(c.viewport),xe.copy(c.scissor),Fe=c.scissorTest}else _e.copy(Ce).multiplyScalar(he).round(),xe.copy(Qe).multiplyScalar(he).round(),Fe=je;if(W!==0&&(B=g),ae.bindFramebuffer(D.FRAMEBUFFER,B)&&ae.drawBuffers(c,B),ae.viewport(_e),ae.scissor(xe),ae.setScissorTest(Fe),H){const se=Pe.get(c.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,se.__webglTexture,W)}else if(oe){const se=P;for(let me=0;me<c.textures.length;me++){const be=Pe.get(c.textures[me]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+me,be.__webglTexture,W,se)}}else if(c!==null&&W!==0){const se=Pe.get(c.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,se.__webglTexture,W)}Y=-1};function Ti(c){const P=Pe.get(c);return(P.__readFormat!==c.format||P.__readType!==c.type)&&(P.__readFormat=c.format,P.__readType=c.type,P.__formatReadable=nt.textureFormatReadable(c.format),P.__typeReadable=nt.textureTypeReadable(c.type)),P}this.readRenderTargetPixels=function(c,P,W,B,H,oe,Se,se=0){if(!(c&&c.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&Se!==void 0&&(me=me[Se]),Array.isArray(me)&&(me=me[0]),me){const be=ae.getBoundFramebuffer(D.READ_FRAMEBUFFER);ae.bindFramebuffer(D.READ_FRAMEBUFFER,me);try{const Le=c.textures[se],He=Le.format,Me=Le.type;c.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+se);const Be=Ti(Le);if(Be.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=c.width-B&&W>=0&&W<=c.height-H&&D.readPixels(P,W,B,H,te.convert(He),te.convert(Me),oe)}finally{ae.bindFramebuffer(D.READ_FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(c,P,W,B,H,oe,Se,se=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Pe.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&Se!==void 0&&(me=me[Se]),Array.isArray(me)&&(me=me[0]),me)if(P>=0&&P<=c.width-B&&W>=0&&W<=c.height-H){const be=ae.getBoundFramebuffer(D.READ_FRAMEBUFFER);ae.bindFramebuffer(D.READ_FRAMEBUFFER,me);const Le=c.textures[se],He=Le.format,Me=Le.type;c.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+se);const Be=Ti(Le);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(P,W,B,H,te.convert(He),te.convert(Me),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(D.READ_FRAMEBUFFER,be);const Ke=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await yr(D,Ke,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ot),D.deleteSync(Ke),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,P=null,W=0){const B=Math.pow(2,-W),H=Math.floor(c.image.width*B),oe=Math.floor(c.image.height*B),Se=P!==null?P.x:0,se=P!==null?P.y:0;De.setTexture2D(c,0),ae.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,Se,se,H,oe),ae.unbindTexture()},this.copyTextureToTexture=function(c,P,W=null,B=null,H=0,oe=0){let Se,se,me,be,Le,He,Me,Be,ot;const Ke=c.isCompressedTexture?c.mipmaps[oe]:c.image;if(W!==null)Se=W.max.x-W.min.x,se=W.max.y-W.min.y,me=W.isBox3?W.max.z-W.min.z:1,be=W.min.x,Le=W.min.y,He=W.isBox3?W.min.z:0;else{const ke=Math.pow(2,-H);Se=Math.floor(c.width*ke),se=Math.floor(c.height*ke),c.isDataArrayTexture?me=Ke.depth:c.isData3DTexture?me=Math.floor(Ke.depth*ke):me=1,be=0,Le=0,He=0}B!==null?(Me=B.x,Be=B.y,ot=B.z):(Me=0,Be=0,ot=0);const Ye=te.convert(P.format),gt=te.convert(P.type);let Ee;P.isData3DTexture?(De.setTexture3D(P,0),Ee=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(De.setTexture2DArray(P,0),Ee=D.TEXTURE_2D_ARRAY):(De.setTexture2D(P,0),Ee=D.TEXTURE_2D),ae.activeTexture(D.TEXTURE0),ae.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),ae.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ae.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);const xt=ae.getParameter(D.UNPACK_ROW_LENGTH),ze=ae.getParameter(D.UNPACK_IMAGE_HEIGHT),jt=ae.getParameter(D.UNPACK_SKIP_PIXELS),vt=ae.getParameter(D.UNPACK_SKIP_ROWS),An=ae.getParameter(D.UNPACK_SKIP_IMAGES);ae.pixelStorei(D.UNPACK_ROW_LENGTH,Ke.width),ae.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ke.height),ae.pixelStorei(D.UNPACK_SKIP_PIXELS,be),ae.pixelStorei(D.UNPACK_SKIP_ROWS,Le),ae.pixelStorei(D.UNPACK_SKIP_IMAGES,He);const $t=c.isDataArrayTexture||c.isData3DTexture,en=P.isDataArrayTexture||P.isData3DTexture;if(c.isDepthTexture){const ke=Pe.get(c),pt=Pe.get(P),It=Pe.get(ke.__renderTarget),Je=Pe.get(pt.__renderTarget);ae.bindFramebuffer(D.READ_FRAMEBUFFER,It.__webglFramebuffer),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let ct=0;ct<me;ct++)$t&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pe.get(c).__webglTexture,H,He+ct),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pe.get(P).__webglTexture,oe,ot+ct)),D.blitFramebuffer(be,Le,be+Se,Le+se,Me,Be,Me+Se,Be+se,D.DEPTH_BUFFER_BIT,D.NEAREST);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||c.isRenderTargetTexture||Pe.has(c)){const ke=Pe.get(c),pt=Pe.get(P);ae.bindFramebuffer(D.READ_FRAMEBUFFER,U),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let It=0;It<me;It++)$t?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.__webglTexture,H,He+It):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ke.__webglTexture,H),en?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pt.__webglTexture,oe,ot+It):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pt.__webglTexture,oe),H!==0?D.blitFramebuffer(be,Le,be+Se,Le+se,Me,Be,Me+Se,Be+se,D.COLOR_BUFFER_BIT,D.NEAREST):en?D.copyTexSubImage3D(Ee,oe,Me,Be,ot+It,be,Le,Se,se):D.copyTexSubImage2D(Ee,oe,Me,Be,be,Le,Se,se);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else en?c.isDataTexture||c.isData3DTexture?D.texSubImage3D(Ee,oe,Me,Be,ot,Se,se,me,Ye,gt,Ke.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,oe,Me,Be,ot,Ke.width,Ke.height,me,Ye,Ke.data):D.texSubImage3D(Ee,oe,Me,Be,ot,Se,se,me,Ye,gt,Ke):c.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,Me,Be,Se,se,Ye,gt,Ke.data):c.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,Me,Be,Ke.width,Ke.height,Ye,Ke.data):D.texSubImage2D(D.TEXTURE_2D,oe,Me,Be,Se,se,Ye,gt,Ke);ae.pixelStorei(D.UNPACK_ROW_LENGTH,xt),ae.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ze),ae.pixelStorei(D.UNPACK_SKIP_PIXELS,jt),ae.pixelStorei(D.UNPACK_SKIP_ROWS,vt),ae.pixelStorei(D.UNPACK_SKIP_IMAGES,An),oe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Ee),ae.unbindTexture()},this.initRenderTarget=function(c){Pe.get(c).__webglFramebuffer===void 0&&De.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?De.setTextureCube(c,0):c.isData3DTexture?De.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?De.setTexture2DArray(c,0):De.setTexture2D(c,0),ae.unbindTexture()},this.resetState=function(){V=0,G=0,Z=null,ae.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(n),t.unpackColorSpace=at._getUnpackColorSpace()}}function Hn(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},f={},M=e[0].morphTargetsRelative,m=new an;m.morphTargetsRelative=M;let b=0;for(let T=0;T<e.length;++T){const w=e[T];let _=0,A=0;if(t!==(w.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const E in w.attributes){if(!i.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+'. All geometries must have compatible attributes; make sure "'+E+'" attribute exists among all geometries, or in none of them.'),null;o[E]===void 0&&(o[E]=[]),o[E].push(w.attributes[E]),_++}if(_!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". Make sure all geometries have the same number of attributes."),null;if(M!==w.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const E in w.morphAttributes){if(!r.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+".  .morphAttributes must be consistent throughout all geometries."),null;if(w.morphAttributes[E].length!==e[0].morphAttributes[E].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+'. All geometries must have the same number of morph targets for the "'+E+'" morph attribute.'),null;f[E]===void 0&&(f[E]=[]),f[E].push(w.morphAttributes[E]),A++}if(A!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". Make sure all geometries have the same number of morph attributes."),null;if(n){let E;if(t)E=w.index.count;else if(w.attributes.position!==void 0)E=w.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+T+". The geometry must have either an index or a position attribute"),null;m.addGroup(b,E,T),b+=E}}if(t){let T=0;const w=[];for(let _=0;_<e.length;++_){const A=e[_].index;for(let E=0;E<A.count;++E)w.push(A.getX(E)+T);T+=e[_].attributes.position.count}m.setIndex(w)}for(const T in o){const w=Oa(o[T]);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+T+" attribute."),null;m.setAttribute(T,w)}for(const T in f){const w=f[T][0].length;if(w!==0){m.morphAttributes=m.morphAttributes||{},m.morphAttributes[T]=[];for(let _=0;_<w;++_){const A=[];for(let y=0;y<f[T].length;++y)A.push(f[T][y][_]);const E=Oa(A);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+T+" morphAttribute."),null;m.morphAttributes[T].push(E)}}}return m}function Oa(e){let n,t,i,r=-1,o=0;for(let b=0;b<e.length;++b){const T=e[b];if(n===void 0&&(n=T.array.constructor),n!==T.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=T.itemSize),t!==T.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=T.normalized),i!==T.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const w=T.isInterleavedBufferAttribute?Wt:T.gpuType;if(r===-1&&(r=w),r!==w)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=T.count*t}const f=new n(o),M=new yn(f,t,i);let m=0;for(let b=0;b<e.length;++b){const T=e[b];if(T.isInterleavedBufferAttribute){const w=m/t;for(let _=0,A=T.count;_<A;_++)for(let E=0;E<t;E++){const y=T.getComponent(_,E);M.setComponent(_+w,E,y)}}else f.set(T.array,m);m+=T.count*t}return r!==void 0&&(M.gpuType=r),M}const Ju=new Float64Array(1);new Int32Array(Ju.buffer);const ju="'Baloo 2','Mukta',sans-serif";function yt(e,n,t,i=!0){const r=document.createElement("canvas");r.width=e,r.height=n,t(r.getContext("2d"),e,n);const o=new Yo(r);return o.wrapS=o.wrapT=Va,o.anisotropy=8,i&&(o.colorSpace=Ba),o}const xn=e=>{e=e.index?e.toNonIndexed():e;for(const n of Object.keys(e.attributes))["position","normal","uv","color"].includes(n)||e.deleteAttribute(n);return e};function pe(e,n,t=2){e=xn(e);const i=e.attributes.position,r=e.attributes.normal,o=new Ze(n),f=new Float32Array(i.count*3),M=new Float32Array(i.count*2);for(let m=0;m<i.count;m++){o.toArray(f,m*3);const b=Math.abs(r.getX(m)),T=Math.abs(r.getY(m)),w=Math.abs(r.getZ(m));T>b&&T>w?M.set([i.getX(m)/t,i.getZ(m)/t],m*2):b>w?M.set([i.getZ(m)/t,i.getY(m)/t],m*2):M.set([i.getX(m)/t,i.getY(m)/t],m*2)}return e.setAttribute("color",new yn(f,3)),e.setAttribute("uv",new yn(M,2)),e}const Re=(e,n,t,i=0,r=0,o=0,f=0)=>new Lt(e,n,t).rotateY(f).translate(i,r,o),Xe=(e,n,t,i=0,r=20)=>new Nn(e,n,t,r).translate(0,i,0),Ve=(e,n,t,i=!0)=>{const r=new ft(Hn(n.map(xn)),t);return r.castShadow=i,r.receiveShadow=!0,e.add(r),r};function ti(e,n,t,i,r=.5){const f=[],M=[];for(let b=0;b<4;b++)for(let T=0;T<=10;T++)for(let w=0;w<=5;w++){const _=T/10*2-1,A=w/5,E=e+(n-e)*A,y=Math.abs(_)**5*(1-A)**2,p=b*Math.PI/2,u=_*E*(1+y*.06),S=E*(1+y*.06),F=i+t*(A*.72+A*A*.28)+y*r;if(f.push(u*Math.cos(p)+S*Math.sin(p),F,S*Math.cos(p)-u*Math.sin(p)),T<10&&w<5){const L=b*11*6+T*6+w;M.push(L,L+6,L+1,L+1,L+6,L+7)}}const m=new an;return m.setAttribute("position",new kt(f,3)),m.setIndex(M),m.setAttribute("uv",new kt(new Float32Array(f.length/3*2),2)),m.computeVertexNormals(),m}const pi=(e,n,t,i,r)=>{for(let o=0;o<i;o++){const f=Math.random()<.5?0:255;e.fillStyle=`rgba(${f},${f},${f},${Math.random()*r})`,e.fillRect(Math.random()*n,Math.random()*t,1+Math.random()*3,1+Math.random()*3)}},Ar=(e,n,t,i,r,o=[150,70,48])=>{e.fillStyle="#8d7a68",e.fillRect(0,0,n,t);for(let f=0,M=0;f<t;f+=r,M++)for(let m=M%2?-i/2:0;m<n;m+=i){const b=.78+Math.random()*.4;e.fillStyle=`rgb(${o.map(T=>T*b|0)})`,e.fillRect(m+1,f+1,i-2,r-2)}pi(e,n,t,2500,.12)};function ed(e,n,t){const r=n*128,o=[],f=yt(512,r,m=>{if(e==="brick")Ar(m,512,r,16,8);else{m.fillStyle=e,m.fillRect(0,0,512,r),pi(m,512,r,5e3,.07);for(let b=0;b<26;b++){const T=Math.random()*512,w=m.createLinearGradient(0,0,0,r);w.addColorStop(0,"rgba(60,45,30,.16)"),w.addColorStop(1,"rgba(60,45,30,0)"),m.fillStyle=w,m.fillRect(T,0,2+Math.random()*12,r)}}for(let b=0;b<n;b++){const T=r-(b+1)*128;m.fillStyle="rgba(40,26,16,.5)",m.fillRect(0,T+122,512,6);for(let w=0;w<t;w++){const _=512/t,A=w*_+_/2,E=b===0&&e!=="mud",y=E?_*.78:44,p=E?92:66,u=T+(E?28:30);if(m.fillStyle="#3d2415",m.fillRect(A-y/2-8,u-8,y+16,p+14),m.fillStyle="#5d3a20",m.fillRect(A-y/2-14,u-12,y+28,6),m.fillRect(A-y/2-12,u+p+2,y+24,6),m.fillStyle=E?["#2f5d74","#7a3328","#2f5a3a","#6b5a2a"][w*7%4]:"#1b2530",m.fillRect(A-y/2,u,y,p),E){m.fillStyle="rgba(0,0,0,.22)";for(let S=0;S<p;S+=7)m.fillRect(A-y/2,u+S,y,2)}else{m.strokeStyle="#6b4526",m.lineWidth=3,m.beginPath();for(let S=1;S<3;S++)m.moveTo(A-y/2+y*S/3,u),m.lineTo(A-y/2+y*S/3,u+p);m.moveTo(A-y/2,u+p*.4),m.lineTo(A+y/2,u+p*.4),m.stroke(),m.fillStyle="rgba(190,215,235,.16)",m.fillRect(A-y/2,u,y,p*.4),Math.random()<.55&&o.push([A-y/2,u,y,p])}}}}),M=yt(512,r,m=>{m.fillStyle="#000",m.fillRect(0,0,512,r);for(const[b,T,w,_]of o)m.fillStyle=["#ffb65c","#ffd28c","#ff9f45"][Math.random()*3|0],m.fillRect(b,T,w,_),m.fillStyle="#1a0d04",m.fillRect(b+w/3,T,3,_),m.fillRect(b+w*2/3,T,3,_),m.fillRect(b,T+_*.4,w,3)});return[f,M]}const td=(e=`${pa.suncoast.ne}  ·  ${pa.suncoast.en}`)=>yt(1024,512,(n,t,i)=>{const r=n.createLinearGradient(0,0,t,i);r.addColorStop(0,"#12504e"),r.addColorStop(1,"#0c3436"),n.fillStyle=r,n.fillRect(0,0,t,i),n.fillStyle="#c8242f",n.fillRect(0,i-104,t,104),n.fillStyle="#ffd34d",n.fillRect(0,i-112,t,8),n.drawImage(ci.logo,36,52,292,292),n.textAlign="left",n.textBaseline="middle",n.fillStyle="#fff",qt(n,On.appNameNe,366,138,620,170,800),n.fillStyle="#ffd34d",qt(n,On.appName,366,292,620,118,700),n.textAlign="center",n.fillStyle="#fff",qt(n,e,t/2,i-46,940,72,700),pi(n,t,i,1500,.06)});function qt(e,n,t,i,r,o,f){do e.font=`${f} ${o}px ${ju}`;while(e.measureText(n).width>r&&(o-=4)>12);e.fillText(n,t,i)}const sd=()=>yt(1024,512,(e,n,t)=>{e.fillStyle="#000",e.fillRect(0,0,n,t),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.filter="blur(2px)",qt(e,On.appNameNe,n/2,160,900,260,800),qt(e,On.appName.toUpperCase(),n/2,390,900,170,800)},!1),nd=(e,n,t="#1c4f9c")=>yt(512,256,(i,r,o)=>{i.fillStyle=t,i.fillRect(0,0,r,o),i.strokeStyle="#fff",i.lineWidth=8,i.strokeRect(12,12,r-24,o-24),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",qt(i,e,r/2,96,450,100,700),qt(i,n,r/2,186,450,62,600)}),id=["#2b5fc4","#f3f0e6","#c72430","#2b8743","#e9b92c"];function ld(e,n){const t=da("rock2"),i=da("planks"),r=s=>new li({roughness:.85,...s}),o=r({map:t,vertexColors:!0}),f=r({vertexColors:!0,roughness:.7}),M=r({map:i,vertexColors:!0}),m=r({color:14260766,metalness:.85,roughness:.3}),b=r({map:yt(256,256,(s,a,d)=>Ar(s,a,d,32,16)),vertexColors:!0}),T=r({side:Tt,vertexColors:!0,map:yt(256,256,(s,a,d)=>{s.fillStyle="#fff",s.fillRect(0,0,a,d);for(let C=0;C<d;C+=16)for(let v=0;v<a;v+=16){const R=150+Math.random()*90|0;s.fillStyle=`rgb(${R},${R},${R})`,s.fillRect(v+1,C+1,14,12),s.fillStyle="rgba(0,0,0,.4)",s.fillRect(v,C+13,16,3)}})}),w=r({vertexColors:!0,side:Tt,roughness:.95}),_=r({map:td(n),roughness:.5,side:Tt});e&&(_.emissive.set(16777215),_.emissiveMap=_.map,_.emissiveIntensity=.45);const A=[],E=()=>new Qo,y=new li({color:16773590,emissive:16762490,emissiveIntensity:e?6:.4});function p(s,a,d,C,v=.75){const R=Math.max(4,Math.round(a.distanceTo(d)/(v*1.25))),I=[],g=[],U=new Ze,k=d.clone().sub(a).setY(0).normalize(),V=[],G=new ye;for(let Fe=0;Fe<R;Fe++){const K=(Fe+.5)/R;G.lerpVectors(a,d,K),G.y-=C*4*K*(1-K),V.push(G.clone()),U.set(id[Fe%5]);const ce=k.x*v*.45,ge=k.z*v*.45,Ae=v*1.15,he=-k.z*.12,Oe=k.x*.12;for(const[ht,Ce]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])I.push(G.x+ce*ht+he*Ce,G.y-Ae*Ce,G.z+ge*ht+Oe*Ce),U.toArray(g,g.length)}const Z=new an;Z.setAttribute("position",new kt(I,3)),Z.setAttribute("color",new kt(g,3)),Z.computeVertexNormals();const Y=new ft(Z,w);Y.castShadow=!0,s.add(Y);const ee=new Jo(new an().setFromPoints([a,...V,d]),new jo({color:4866616}));s.add(ee);const _e=Float32Array.from(I),xe=Z.attributes.position;return A.push((Fe,K)=>{if(!(K&&!K(Y))){for(let ce=0;ce<R;ce++)for(const ge of[2,4,5]){const Ae=ce*6+ge,he=Math.sin(Fe*5+ce*1.3)*.16+Math.sin(Fe*8.3+ce*2.1)*.07;xe.setX(Ae,_e[Ae*3]-k.z*he),xe.setZ(Ae,_e[Ae*3+2]+k.x*he)}xe.needsUpdate=!0}}),Y.userData.mid=a.clone().add(d).multiplyScalar(.5),Y}const u=(s,a,d)=>new ye(s,a,d),S=yt(256,256,(s,a)=>{s.fillStyle="#e0a92c",s.fillRect(0,0,a,a),s.strokeStyle="#8c1a1a",s.lineWidth=8,s.strokeRect(6,6,a-12,a-12);for(const d of[-1,1])s.save(),s.translate(128+d*54,118),s.scale(d,1),s.fillStyle="#fff",s.beginPath(),s.moveTo(-38,6),s.quadraticCurveTo(0,-26,42,-2),s.quadraticCurveTo(6,26,-38,6),s.fill(),s.fillStyle="#1f4f9b",s.beginPath(),s.arc(2,0,15,0,7),s.fill(),s.fillStyle="#0a0a12",s.beginPath(),s.arc(2,0,7,0,7),s.fill(),s.strokeStyle="#1a120c",s.lineWidth=7,s.beginPath(),s.moveTo(-42,0),s.quadraticCurveTo(0,-38,50,-8),s.stroke(),s.strokeStyle="#8c1a1a",s.lineWidth=6,s.beginPath(),s.moveTo(-40,-22),s.quadraticCurveTo(4,-58,48,-28),s.stroke(),s.restore();s.strokeStyle="#8c1a1a",s.lineWidth=7,s.beginPath(),s.arc(128,170,11,Math.PI*1.1,Math.PI*2.6),s.quadraticCurveTo(120,196,128,210),s.stroke(),s.fillStyle="#c4202a",s.beginPath(),s.arc(128,78,7,0,7),s.fill()}),F={stupa(){const s=E(),a="#f1ece0";Ve(s,[pe(Re(24,6,24,0,-2.4),"#cfc4b0"),pe(Re(24,.3,24,0,.7),a),pe(Re(20,1.3,20,0,1.4),a),pe(Re(20,1.3,13,0,1.4),a),pe(Re(16,1.3,16,0,2.7),a)],o),Ve(s,[pe(Xe(7.4,7.6,.8,3.7,40),a),pe(new Gt(6.7,44,18,0,7,0,Math.PI/2).scale(1,.84,1).translate(0,4,0),"#fbf8f0")],f);const d=yt(512,128,(g,U,k)=>{g.clearRect(0,0,U,k),g.fillStyle="rgba(214,150,30,.85)";for(let V=0;V<8;V++)g.beginPath(),g.arc(32+V*64,0,30,0,Math.PI),g.fill()}),C=new ft(new Gt(6.74,44,8,0,Math.PI*2,.55,.5).scale(1,.84,1).translate(0,4,0),r({map:d,transparent:!0}));s.add(C);const v=r({map:S,roughness:.45,metalness:.2}),R=new ft(new Lt(3,2.5,3).translate(0,10.7,0),v);R.castShadow=!0,s.add(R);const I=[new Lt(3.6,.35,3.6).translate(0,12.1,0)];for(let g=0;g<13;g++){const U=1.55-g*.1;I.push(Xe(U-.1,U,.3,12.5+g*.34,24))}I.push(Xe(.95,.95,.12,17.2,24),Xe(.05,.3,1.5,18,12),new Gt(.26,12,8).translate(0,18.9,0)),Ve(s,I,m);for(const[g,U]of[[1,1],[1,-1],[-1,1],[-1,-1]])p(s,u(g*.6,17,U*.6),u(g*12.4,2.4,U*12.4),1.5,.62),Ve(s,[pe(Xe(.05,.07,2,1.7,6).translate(g*12.4,0,U*12.4),"#7a5a3a")],f);return s},temple(){const s=E(),a="#4a2814";Ve(s,[pe(Re(20,6,20,0,-2.6),"#b8a890"),...[0,1,2,3].map(R=>pe(Re(18-R*2.6,.8,18-R*2.6,0,.8+R*.8),"#c9b69a"))],o),Ve(s,[pe(Re(6,3.8,6,0,5.5),"#fff"),pe(Re(4.4,3.6,4.4,0,10.4),"#fff"),pe(Re(3,3,3,0,14.6),"#fff")],b);const d=[[5.7,2.3,2.2,7.1],[4.3,1.6,1.9,11.7],[3,.25,2.4,15.7]];Ve(s,d.map(([R,I,g,U])=>pe(ti(R,I,g,U),"#9c4a30",3)),T),Ve(s,d.map(([R,I,g,U])=>pe(ti(R-.05,I,g*.3,U-.12),"#3a1d0e",1)),T);const C=[];for(const[R,I,g,U]of[[3,6.9,5.2,4],[2.2,11.4,3.9,3],[1.5,15.4,2.6,3]])for(let k=0;k<4;k++)for(let V=0;V<U;V++){const G=(V/(U-1)*2-1)*R*.95,Z=Math.hypot(g-R,1.6);C.push(pe(new Lt(.17,Z,.17).rotateX(Math.atan2(g-R,1.6)).translate(G,I-.5,(R+g)/2-.1).rotateY(k*Math.PI/2),"#7a4420"))}for(let R=0;R<4;R++){C.push(pe(Re(1.7,2.6,.25,0,4.9,3.02).rotateY(R*Math.PI/2),a),pe(Re(2.6,.3,.4,0,6.3,3.05).rotateY(R*Math.PI/2),a));for(const I of[-1,1])C.push(pe(Re(.3,3.6,.3,I*4.1,5.4,4.1).rotateY(R*Math.PI/2),a)),C.push(pe(Re(1,1.2,.2,I*1.1,10.4,2.22).rotateY(R*Math.PI/2),a))}return Ve(s,C,M),Ve(s,[new Lt(1,2,.1).translate(0,4.7,3.17),Xe(.5,.7,.3,18.2),new Gt(.5,16,10).translate(0,18.7,0),Xe(.04,.3,1.5,19.7,10),Xe(.6,.6,.05,19.6)],m),Ve(s,[-1,1].flatMap(R=>[pe(Re(1,1,1.6,R*2.2,3.4-.6,8.6),"#a8987e"),pe(new Gt(.55,12,10).scale(1,1.2,1).translate(R*2.2,4,8.9),"#a8987e"),pe(new Gt(.38,12,10).translate(R*2.2,4.8,9.2),"#a8987e")]),o),Ve(s,[Xe(.35,.55,.8,3.4)],m).position.set(4.6,0,8.4),Ve(s,[pe(Re(.15,3,.15,3.9,3.2,8.4),a),pe(Re(.15,3,.15,5.3,3.2,8.4),a),pe(Re(1.8,.2,.3,4.6,4.7,8.4),a)],M),s},tower(){const s=E(),a="#f4f0e6",d=[pe(Xe(6.5,7,6,-2,32),"#cbbfa8")];let C=1;for(let v=0;v<9;v++){const R=3.7-v*.2;d.push(pe(Xe(R-.16,R,3.6,C+1.8,32),a),pe(Xe(R+.25,R+.1,.3,C+3.6,32),"#d9cfbd"));for(let I=0;I<8;I++)d.push(pe(new Lt(.5,1.2,.2).translate(0,C+1.8,R-.06).rotateY(I*Math.PI/4),"#3a2c22"));C+=3.7}return d.push(pe(Xe(2.9,2.6,.5,C+.2,32),a)),Ve(s,d,f),Ve(s,[Xe(1.5,1.6,1.4,C+1),new Gt(1.6,24,12,0,7,0,1.57).translate(0,C+1.7,0),Xe(.03,.35,3,C+4.6,10)],m),s},wheels(s){const a=E();Ve(a,[pe(Re(1.6,2,13,0,0),"#b7a88e"),pe(Re(.3,1.8,13,s*.6,1.8),"#b7a88e")],o),Ve(a,[pe(Re(2.3,.15,13.6,0,3),"#5a3018"),...[-6.3,-3.1,0,3.1,6.3].map(d=>pe(Re(.16,2,.16,-s*.7,2,d),"#5a3018"))],M);for(let d=0;d<9;d++){const C=Ve(a,[Xe(.36,.36,1,0,18),Xe(.4,.4,.06,.5),Xe(.4,.4,.06,-.5),Xe(.04,.04,1.5,0,6)],m);C.position.set(-s*.3,1.85,-5.6+d*1.4),A.push(R=>{C.rotation.y=R*1.6+d}),Ve(a,[Xe(.37,.37,.3,0,18)],r({color:10691102,roughness:.5}),!1).position.copy(C.position)}return a},gate(s,a,d){const C=E(),v=[],R=[];for(const V of[-1,1])v.push(pe(Re(1.8,11,1.8,V*s,2.4),"#fff")),R.push(pe(ti(1.9,.15,1.2,9.2,.3).translate(V*s,0,0),"#9c4a30",3));Ve(C,v,b),Ve(C,[...[-1,1].flatMap(V=>[pe(Re(2.2,.35,2.2,V*s,7.9),"#5a3018"),pe(Re(2.3,.5,2.3,V*s,.5),"#5a3018")]),pe(Re(s*2+1.4,.4,1.3,0,9.1),"#5a3018"),pe(Re(s*2,.3,.9,0,5.75),"#5a3018")],M);{const V=s+1.2,G=(Z,Y,ee,_e)=>{const xe=new ha([[-ee,0],[ee,0],[ee*.3,_e*.55],[0,_e],[-ee*.3,_e*.55]].map(Fe=>new Et(...Fe)));return new ma(xe,{depth:Y*2,bevelEnabled:!1}).translate(0,Z,-Y).rotateY(Math.PI/2)};R.push(pe(G(9.3,V,1.9,1.5),"#9c4a30",3),pe(G(10.9,s*.45,1.4,1.5),"#9c4a30",3))}Ve(C,R,T),Ve(C,[-1,0,1].map(V=>Xe(.03,.22,1.2,V?10.9:12.9,10).translate(V*s*(V?1:0),0,0)),m);const I=yt(2048,384,(V,G,Z)=>{const Y=V.createLinearGradient(0,0,0,Z);Y.addColorStop(0,"#c8242f"),Y.addColorStop(1,"#93141f"),V.fillStyle=Y,V.fillRect(0,0,G,Z),V.strokeStyle="#ffd34d",V.lineWidth=12,V.strokeRect(12,12,G-24,Z-24),V.drawImage(ci.logo,48,56,272,272),V.drawImage(ci.logo,G-320,56,272,272),V.textAlign="center",V.textBaseline="middle",V.fillStyle="#fff",qt(V,a,G/2,150,1300,176,800),V.fillStyle="#ffe08a",qt(V,d,G/2,302,1300,92,700)}),g=r({map:I,roughness:.6});e&&(g.emissive.set(16777215),g.emissiveMap=I,g.emissiveIntensity=.5);const U=r({color:3808528}),k=new ft(new Lt(s*2-1.8,3,.5),[U,U,U,U,g,g]);return k.position.y=7.4,k.castShadow=!0,C.add(k),C},board(s=9,a=3){const d=E(),C=s/2,v=new ft(new ln(s,C),_);return v.position.set(0,a+C/2,.16),v.castShadow=!0,d.add(v),Ve(d,[pe(Re(s+.3,.16,.2,0,a),"#40464b"),pe(Re(s+.3,.16,.2,0,a+C),"#40464b"),pe(Re(s,C,.06,0,a+C/2),"#565d63"),...[-.36,.36].flatMap(R=>[pe(Re(.24,a+C+5,.24,s*R,(a+C-5)/2,-.2),"#40464b"),pe(new Lt(.14,a+C,.14).rotateX(.45).translate(s*R,(a+C)*.36,-1.6),"#40464b")])],f),d},sign(s,a,d){const C=E(),v=new ft(new ln(2.8,1.4),r({map:nd(s,a,d),roughness:.45,side:Tt,emissive:16777215,emissiveIntensity:0}));return e&&(v.material.emissiveMap=v.material.map,v.material.emissiveIntensity=.3),v.position.set(0,2.9,.08),v.castShadow=!0,C.add(v),Ve(C,[pe(Xe(.06,.06,5,1,8).translate(-.9,0,0),"#8e9499"),pe(Xe(.06,.06,5,1,8).translate(.9,0,0),"#8e9499")],f),C},flags(s){const a=E();Ve(a,[-1,1].flatMap(d=>[-9,0,9].map(C=>pe(Xe(.09,.14,14,4,8).translate(d*s,0,C),"#6e4f33"))),M);for(const[d,C]of[[-9,-9],[-9,0],[0,0],[0,9],[9,9],[9,0]])p(a,u(-s,10.6,d),u(s,10.6,C),1.7);return a},hanging(s){const a=E(),d=s/2,C=g=>4*(g/d)**2,v=g=>1.4+8*(g/d)**2,R=(g,U,k)=>pe(new ui(new fi(Array.from({length:13},(V,G)=>u(U,g(-d+G*s/12),-d+G*s/12))),36,k,5),"#4b5055");Ve(a,[-.9,.9].flatMap(g=>[R(v,g,.06),R(C,g,.05)]).concat(...[-d,d].map(g=>[-1.3,1.3].map(U=>pe(Re(.9,26,.9,U,-2.6,g),"#a89c88")))),f);const I=[];for(let g=-d;g<d;g+=.5)I.push(pe(Re(1.8,.07,.4,0,C(g),g),"#a07b50"));for(let g=-d;g<d;g+=1.6)for(const U of[-.9,.9])I.push(pe(Re(.03,v(g)-C(g),.03,U,(v(g)+C(g))/2,g),"#888"));return Ve(a,I,M),p(a,u(1,9.6,-d),u(1,9.6,d),7.4,.6),a},raft(){const s=E(),a=r({color:14168863,roughness:.45}),d=new fi([[1.5,-3],[1.6,0],[1.4,2.6],[0,3.9],[-1.4,2.6],[-1.6,0],[-1.5,-3],[0,-3.8]].map(([v,R])=>u(v,.45+Math.max(0,Math.abs(R)-2)*.28,R)),!0);Ve(s,[new ui(d,60,.48,12,!0),...[-1.4,0,1.4].map(v=>new Nn(.33,.33,2.8,12).rotateZ(Math.PI/2).translate(0,.55,v))],a),Ve(s,[pe(Re(2.6,.1,6,0,.25),"#33383c"),...[[-1,-1,.5],[1,.6,-.5],[-1,1.8,.4]].flatMap(([v,R,I])=>[pe(new Nn(.03,.03,2,6).rotateZ(1*v+I*.2).translate(v*1.6,1.1,R),"#d9b36a"),pe(Re(.28,.5,.05,v*2.5,.6,R),"#e8c93a")]),pe(Xe(.05,.05,3.4,1.8,8),"#888f95")],f);const C=new ft(new ln(3.2,1.6),_);return C.position.set(0,2.9,0),C.rotation.y=Math.PI/2,s.add(C),s},heli(){const s=E(),a=new Gt(1,24,16).scale(1,1.05,1.9),d=r({color:13116463,roughness:.3,metalness:.2}),C=new Ko({color:659992,roughness:.05,clearcoat:1});Ve(s,[a,new Nn(.16,.4,4.2,12).rotateX(Math.PI/2).translate(0,.35,-3.4),Re(.1,1.3,.8,0,.9,-5.3),Re(1.5,.07,.4,0,.4,-4.8)],d),Ve(s,[new Gt(.99,20,12).scale(.93,.82,1.2).translate(0,.16,.86)],C),Ve(s,[-1,1].flatMap(U=>[Re(.08,.08,3.2,U*.95,-1.5,.1),Re(.06,.7,.06,U*.8,-1.2,1),Re(.06,.7,.06,U*.8,-1.2,-.8)]).concat(Xe(.08,.08,.6,1.25)),r({color:2303787,metalness:.6}));const v=new ft(new ln(1.7,.85),_);for(const U of[1,-1]){const k=v.clone();k.position.set(U*1.02,.05,-.35),k.rotation.y=U*Math.PI/2,s.add(k)}const R=E();Ve(R,[Re(.28,.03,9),Re(9,.03,.28)],r({color:1711392}),!1),R.position.y=1.55;const I=new ft(new $o(4.5,40).rotateX(-Math.PI/2),new Zo({color:2236962,transparent:!0,opacity:.13,side:Tt,depthWrite:!1}));R.add(I);const g=Ve(s,[Re(.06,1.5,.12),Re(.06,.12,1.5)],r({color:1711392}),!1);return g.position.set(.15,.9,-5.3),s.add(R),s.userData={rotor:R,tail:g},s}};function L(s){const a=(I,g,U)=>{const[k,V]=ed(I,g,U);return r({map:k,emissiveMap:V,emissive:16777215,emissiveIntensity:e?1.6:0})},d=pe(Re(1,1,1),"#fff")&&r({map:t,color:9278105}),C=r({map:t,color:13352100}),v=r({color:12170152,map:t}),R=(I,g,U,k)=>{const V=xn(new Lt(I,g,U).translate(0,g/2,0)),G=[],Z=[pe(Re(I+.5,6,U+.5,0,-2.6),"#fff")];if(k){const ee=new ha([[-U/2-k,-.25],[U/2+k,-.25],[U/2+k,0],[0,U*.36],[-U/2-k,0]].map(_e=>new Et(..._e)));G.push(pe(new ma(ee,{depth:I+k*2,bevelEnabled:!1}).translate(0,g,-I/2-k).rotateY(Math.PI/2),"#fff",3))}else G.push(pe(Re(I+.6,.35,U+.6,0,g+.1),"#fff"),pe(Re(I+.3,.9,.2,0,g+.6,U/2),"#fff"),pe(Re(I+.3,.9,.2,0,g+.6,-U/2),"#fff"),pe(Re(.2,.9,U,I/2,g+.6),"#fff"),pe(Re(.2,.9,U,-I/2,g+.6),"#fff"),pe(Re(2.4,2.2,2.4,I*.22,g+1.2,-U*.2),"#fff"),pe(Xe(.7,.7,1.4,g+3,14).translate(I*.22,0,-U*.2),"#222"));const Y=[V,Hn(G.map(xn)),Z[0]].map(ee=>(ee=xn(ee),ee.deleteAttribute("color"),ee));return Hn(Y,!0)};return s?[["brick",4,4,11,13.5,9,0],["#d8c39a",5,4,10,16.5,9,0],["#a9c0b4",4,3,9,13.5,9,0],["#cf9a7c",6,4,11,19.5,9,0],["brick",3,4,12,10,9,1.1],["#e6dfcf",5,3,9,16,9,0]].map(([I,g,U,k,V,G,Z])=>({geo:R(k,V,G,Z),mats:[a(I,g,U),Z?N:v,C],w:k,h:V,d:G})):[["#c9793f",2,3,8,5.4,5.2,.9],["#e9e0cc",2,3,8.6,5.4,5.4,.9],["brick",2,3,8,5.8,5.4,.9]].map(([I,g,U,k,V,G,Z])=>({geo:R(k,V,G,Z),mats:[a(I,g,U),d,C],w:k,h:V,d:G}))}const N=r({map:T.map,color:10242608});return F.shop=()=>{const s=E(),a=L(!1)[1],d=new ft(a.geo,a.mats);d.castShadow=d.receiveShadow=!0,s.add(d);const C=F.sign("चिया पसल","Tea shop","#8e2a1c");return C.children[0].position.set(0,3,3.6),s.add(C.children[0]),Ve(s,[pe(Re(8,.12,2.2,0,2.5,3.8),"#7a5230"),...[-3.8,3.8].map(v=>pe(Re(.14,4,.14,v,.6,4.7),"#5a3a22")),pe(Re(2.2,.8,.6,1.6,.4,3.7),"#6b4526"),pe(Re(1.8,.1,.5,-1.8,.5,4.2),"#8a6238")],M),s},{make:F,houses:L,waves:A,board:_,stone:o,wood:M,paint:f,gold:m,lampMat:y,stoneMap:t,plankMap:i,flagLine:p,tint:pe,box:Re,cyl:Xe}}const{lerp:ni}=dr,br=`
  vec2 h2(vec2 p,float per){p.x=mod(p.x,per);return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
  float h1(float x,float per){return fract(sin(mod(x,per)*91.7+3.1)*4375.85);}
  float wave(float x,float per){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i,per),h1(i+1.,per),f);}
  // Round heads of cloud, in four sizes: height in z, which way the surface faces in xy.
  vec3 heads(vec2 p,float per){vec3 s=vec3(0.);float a=.52;for(int o=0;o<5;o++){vec2 c=floor(p),f=p-c;float all=1e-5,high=0.;vec2 to=vec2(0.);
      for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),r=g+.15+.7*h2(c+g,per)-f;float d=dot(r,r),w=exp(-14.*d);all+=w;to+=r*w;high+=(1.-min(1.,sqrt(d)))*w;}to/=all;high/=all;
      s+=vec3(-to*a*(o<3?1.:.8),high*a);p=p*2.+vec2(0.,17.3);per*=2.;a*=.5;}return s;}
  // One bank of cumulus standing on the horizon: how much sun each spot gets, and how solid it is.
  vec2 heap(vec2 u,float per,float low,float high,float seed,float gaps){
    float x=u.x*per,a=floor(per*.42),b0=floor(per*.55),k=wave(u.x*a+seed,a),t=low+(high-low)*pow(wave(u.x*b0+seed*3.,b0)*.62+k*.38,2.1);
    vec2 q=vec2(x*1.6,u.y*per*1.6/6.28318+seed*5.);vec3 b=heads(q,per*1.6);
    float e=u.y/t,body=(1.-e)*1.25-smoothstep(.0,.9,gaps-k)*1.1,d=body+(b.z-.52)*(1.15+.5*e);
    float solid=smoothstep(.02,.085,d);if(solid<=0.)return vec2(0.);
    return vec2(dot(b.xy,normalize(vec2(-.55,.85)))*2.1+.18+.42*e-smoothstep(.12,.85,d)*.34,solid);}`,cd=`${br}
  // rgb = colour, a = how solid.
  vec4 bank(vec2 u,float per,float low,float high,float seed,float gaps,vec3 far,float veil){
    vec2 h=heap(u,per,low,high,seed,gaps);float lit=h.x,solid=h.y;if(solid<=0.)return vec4(0.);
    vec3 c=mix(vec3(.27,.43,.74),vec3(.56,.74,.96),smoothstep(-.34,.06,lit));c=mix(c,vec3(1.12,1.12,1.1),smoothstep(.06,.34,lit));c=mix(c,vec3(1.3,1.28,1.22),smoothstep(.45,.8,lit));
    c=mix(c,far,clamp(veil+smoothstep(.09,.0,u.y)*.75,0.,1.));return vec4(c,solid);}
  vec3 paintedSky(vec3 r,vec3 sun,vec3 haze){
    float el=asin(clamp(r.y,0.,1.)),m=max(dot(r,sun),0.);vec2 u=vec2(atan(r.z,r.x)/6.28318+.5,el);
    vec3 c=mix(vec3(.36,.68,.98),vec3(.055,.27,.80),smoothstep(.02,.42,el));c=mix(c,vec3(.012,.095,.47),smoothstep(.35,1.25,el));
    c+=vec3(1.,.86,.6)*pow(m,9.)*.16;
    // short dabs of high cloud
    vec2 p=r.xz/(r.y+.32)*3.1;vec3 w=heads(p*vec2(.8,2.1)+40.,4096.);float patchy=heads(p*.55+9.,4096.).z;c=mix(c,vec3(.62,.82,1.05),smoothstep(.66,.8,w.z+patchy*.32-.13)*.75*smoothstep(.2,.5,el));
    vec4 b=bank(u,35.,.05,.2,2.7,.1,haze,.42);c=mix(c,b.rgb,b.a);
    b=bank(u,20.,.08,.44,7.3,.42,haze,.12);c=mix(c,b.rgb,b.a);
    b=bank(u,15.,.05,.74,4.1,.6,haze,.0);c=mix(c,b.rgb,b.a);
    c+=vec3(1.,.9,.7)*(pow(m,90.)*.5)+vec3(1.,.95,.8)*smoothstep(.9991,.9996,m)*30.;return c;}`;function fd(e,n=1024){const t=new Wn(n,{generateMipmaps:!0,minFilter:cn}),i=new es,r=e.autoClear,o=new nn({side:Rt,depthWrite:!1,depthTest:!1,blending:tn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;${br}
    void main(){vec3 r=normalize(d);float el=asin(clamp(r.y,0.,1.));vec2 u=vec2(atan(r.z,r.x)/6.28318+.5,el);vec4 c=vec4(.6,0.,0.,1.);
      vec2 p=r.xz/(r.y+.32)*3.1;c.b=smoothstep(.66,.8,heads(p*vec2(.8,2.1)+40.,4096.).z+heads(p*.55+9.,4096.).z*.32-.13)*smoothstep(.2,.5,el);
      float low=smoothstep(.09,.0,el)*.75;
      vec2 h=heap(u,35.,.05,.2,2.7,.1);c=mix(c,vec4((h.x+.4)/1.4,1.,c.b,min(1.,.42+low)),h.y);
      h=heap(u,20.,.08,.44,7.3,.42);c=mix(c,vec4((h.x+.4)/1.4,1.,c.b,min(1.,.14+low)),h.y);
      h=heap(u,15.,.05,.74,4.1,.6);c=mix(c,vec4((h.x+.4)/1.4,1.,c.b,low),h.y);gl_FragColor=clamp(c,0.,1.);}`}),f=new ft(new Gt(10,48,32),o);return i.add(f),e.autoClear=!0,new Vn(.1,100,t).update(e,i),e.autoClear=r,o.dispose(),f.geometry.dispose(),t}function ud(e){return{film:{value:null},look:{value:new Yt},eye:{value:new ye},at:{value:new ye},up:{value:new ye(0,1,0)},on:{value:0},t:{value:0},sky:{value:e}}}function ad(e,n,t,i,{dark:r=.5,least:o=.25,most:f=.93,key:M=""}={}){const m=e.onBeforeCompile;return e.onBeforeCompile=(b,T)=>{m?.call(e,b,T),Object.assign(b.uniforms,{mFilm:n.film,mLook:n.look,mEye:n.eye,mAt:n.at,mUp:n.up,mOn:n.on,mT:n.t,mSky:n.sky,ripple:{value:t}}),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 mP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 mw=vec4(position,1.);
      #ifdef USE_INSTANCING
      mw=instanceMatrix*mw;
      #endif
      mP=(modelMatrix*mw).xyz;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 mP;uniform sampler2D mFilm,ripple;uniform mat4 mLook;uniform vec3 mEye,mAt,mUp;uniform float mOn,mT;uniform samplerCube mSky;
      float mh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float mn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mh(i),mh(i+vec2(1,0)),f.x),mix(mh(i+vec2(0,1)),mh(i+vec2(1,1)),f.x),f.y);}
      vec3 mirror(vec3 P,vec3 N){vec3 V=normalize(P-cameraPosition),R=reflect(V,N);R.y=max(R.y,.015);vec3 s=textureCube(mSky,vec3(-R.x,R.y,R.z)).rgb;s=min(s,vec3(4.));if(mOn<.5)return s;
        float off=abs(dot(P-mAt,mUp)),k=smoothstep(.12,.9,off);vec4 a=mLook*vec4(P+(N-mUp)*length(P-cameraPosition)*.55,1.),b=mLook*vec4(mEye+R*4000.,1.);vec2 q=mix(a.xy/a.w,b.xy/b.w,k);
        float in_=smoothstep(0.,.04,q.x)*smoothstep(1.,.96,q.x)*smoothstep(0.,.03,q.y)*smoothstep(1.,.97,q.y)*step(0.,mix(a.w,b.w,k));return mix(s,min(texture2D(mFilm,q).rgb,vec3(4.)),in_);}`).replace("#include <map_fragment>",`#include <map_fragment>
      float W=0.;vec3 mN=mUp;{vec3 wP=mP;${i}}diffuseColor.rgb*=mix(1.,${r.toFixed(2)},W);`).replace("#include <opaque_fragment>",`if(W>.003){float c=clamp(dot(normalize(cameraPosition-mP),mN),0.,1.),F=${o.toFixed(2)}+(${f.toFixed(2)}-${o.toFixed(2)})*pow(1.-c,2.2);vec3 mir=mirror(mP,normalize(mN));outgoingLight=mix(outgoingLight,mir,F*W);}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"mirror"+M+i,e}function dd(e,n,t,i){const r=new li({roughness:.16,transparent:!0});return r.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float deep;varying float vD;varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=deep;vU=uv;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vD;varying vec2 vU;`)},ad(r,e,n,`
    float far=length(wP-cameraPosition),calm=1./(1.+far*.006);vec2 go=vec2(0.,mT*${t.toFixed(2)});
    vec2 a=texture2D(ripple,vU*.7-go*.5).xy+texture2D(ripple,vU*vec2(2.3,1.7)-go).xy*.6-.8,b=texture2D(ripple,vU*.13+mT*.004).xy-.5;
    mN=normalize(vec3((a.x+b.x)*.34*calm,1.,(a.y+b.y)*.34*calm));
    float crest=smoothstep(.12,.5,a.x+b.y*.8),shore=smoothstep(.3,.03,vD)*smoothstep(-.25,.2,a.y+sin(mT*.9+vU.y*3.)*.12),foam=clamp(shore+crest*${t>.2?".5":".16"}*calm,0.,1.);
    vec3 col=mix(vec3(.12,.80,.74),vec3(.01,.30,.56),smoothstep(.12,.95,vD+b.x*.5));col=mix(col,vec3(.05,.52,.72),crest*.5);
    diffuseColor=vec4(mix(col,vec3(.95,1.,1.),foam)*${i?".5":"1."},smoothstep(.0,.22,vD)*.96);W=1.-foam*.8;`,{dark:1,least:.08,most:t>.2?.6:.34,key:"water"})}function pd(e){const n=new wn,t=new ye,i=new ye,r=new ye,o=new Yt,f=new Ya,M=new St,m=new St,b=new Yt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);return(T,w,_,A,E,y)=>{t.copy(y).normalize();const p=i.copy(_.position).sub(E).dot(t);if(p<.05){e.on.value=0;return}_.updateMatrixWorld(),n.position.copy(_.position).addScaledVector(t,-2*p),o.extractRotation(_.matrixWorld),i.set(0,0,-1).applyMatrix4(o),n.up.set(0,1,0).applyMatrix4(o).reflect(t),n.lookAt(r.copy(n.position).add(i.reflect(t))),n.near=_.near,n.far=_.far,n.updateMatrixWorld(),n.projectionMatrix.copy(_.projectionMatrix),e.look.value.copy(b).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),e.eye.value.copy(n.position),e.at.value.copy(E),e.up.value.copy(t),f.setFromNormalAndCoplanarPoint(t,E).applyMatrix4(n.matrixWorldInverse),M.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const u=n.projectionMatrix,S=u.elements;m.set((Math.sign(M.x)+S[8])/S[0],(Math.sign(M.y)+S[9])/S[5],-1,(1+S[10])/S[14]),M.multiplyScalar(2/M.dot(m)),S[2]=M.x,S[6]=M.y,S[10]=M.z+1-.003,S[14]=M.w,n.projectionMatrixInverse.copy(u).invert(),e.film.value=null,e.on.value=0;const F=T.shadowMap.autoUpdate;T.shadowMap.autoUpdate=!1,T.setRenderTarget(A),T.clear(),T.render(w,n),T.setRenderTarget(null),T.shadowMap.autoUpdate=F,e.film.value=A.texture,e.on.value=1}}const hd=e=>yt(256,256,(n,t)=>{let i=e?5:11;const r=()=>(i=i*16807%2147483647)/2147483647,o=t/2;for(let f=0;f<520;f++){const M=r()*6.2832,m=Math.sqrt(r())*(.7+.3*Math.sin(M*5+1)*Math.sin(M*3))*(f<200?88:104),b=o+Math.cos(M)*m,T=o+Math.sin(M)*m,w=1-T/t,_=96+70*(f/520)+50*w+r()*34|0;n.fillStyle=`rgb(${_},${_},${_})`,n.save(),n.translate(b,T),n.rotate(e?M+(r()-.5)*1.2:r()*6.28),n.beginPath(),n.ellipse(0,0,e?17:14,e?4.6:7.5,0,0,7),n.fill(),n.restore()}});function md(e){let n={pine:7,oak:19,bush:31}[e];const t=()=>(n=n*16807%2147483647)/2147483647,i=[],r=new ye,o=(S,F,L,N=7)=>{const s=N>4?7:3,a=new ui(new fi(S.map(v=>new ye(...v))),s,1,N),d=a.attributes.position,C=a.parameters.path;for(let v=0;v<=s;v++){const R=C.getPointAt(v/s),I=ni(F,L,v/s);for(let g=0;g<=N;g++){const U=v*(N+1)+g;r.fromBufferAttribute(d,U).sub(R).multiplyScalar(I).add(R),d.setXYZ(U,r.x,r.y,r.z)}}i.push(a)},f=[],M=[],m=[],b=[],T=[],w=e==="pine"?7.4:e==="oak"?5.4:.7,_=e==="pine"?13:e==="oak"?9:2,A=(S,F,L,N,s)=>{const a=r.set(t()-.5,t()-.5,t()-.5).cross(F).normalize().clone(),d=F.clone().cross(a),C=f.length/3;for(const[v,R]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.push(S.x+(a.x*v+d.x*R)*L,S.y+(a.y*v+d.y*R)*L,S.z+(a.z*v+d.z*R)*L),M.push(s.x,s.y,s.z),m.push(v*.5+.5,R*.5+.5),b.push(N,N,N);T.push(C,C+1,C+2,C,C+2,C+3)},E=(S,F,L,N,s,a)=>{for(let d=0;d<a;d++){const C=1-2*(d+.5)/a,v=d*2.39996+t(),R=Math.sqrt(1-C*C),I=new ye(Math.cos(v)*R,C,Math.sin(v)*R),g=new ye(S+I.x*N*.74,F+I.y*N*s*.74,L+I.z*N*.74),U=I.clone().add(r.set(t()-.5,t()-.5,t()-.5).multiplyScalar(.9)).normalize(),k=new ye(I.x,I.y/s*.8,I.z).multiplyScalar(.8).add(r.set(g.x,(g.y-w)*.8,g.z).multiplyScalar(.32/Math.max(1,r.length()))).add(r.set(0,.18,0)).normalize();A(g,U.clone(),N*(.62+t()*.16),ni(.4,1.08,dr.smoothstep(I.y,-.9,.75))*ni(.72,1.06,g.y/_),k)}};if(e==="pine"){o([[0,-.4,0],[.12,3,.05],[-.1,7,.1],[.12,12.2,0]],.3,.06);const S=[[3.9,2.2,1.35,2],[5.3,2.25,1.5,3],[6.9,1.85,1.45,3],[8.5,1.4,1.35,3],[10,.85,1.25,2],[11.5,.15,1.2,1],[12.6,0,.75,1]];let F=.6;for(const[L,N,s,a]of S)for(let d=0;d<a;d++){F+=6.2832/a+.35+t()*.5;const C=N*(.8+t()*.4),v=Math.cos(F)*C,R=Math.sin(F)*C,I=L+(t()-.5)*.7;E(v,I,R,s*(.88+t()*.24),.56,15),C>.6&&o([[0,I-.9,0],[v*.5,I-.45,R*.5],[v*.9,I-.15,R*.9]],.085,.04,4)}}else if(e==="oak"){o([[0,-.4,0],[.1,1.5,0],[-.12,3.2,.1],[.1,5.4,0]],.4,.16);for(const[S,F,L,N]of[[0,7.5,0,1.75],[1.7,6.3,.5,1.6],[-1.6,6.5,.7,1.6],[.3,6.2,-1.8,1.6],[-.2,6,1.9,1.5],[2.5,4.7,-.9,1.35],[-2.6,4.8,-.7,1.4],[1.1,4.7,2.3,1.3],[-1.3,4.6,2.2,1.2],[-.6,4.5,-2.5,1.3],[0,5.4,0,1.7]])E(S,F,L,N,.82,20),Math.hypot(S,L)>1&&o([[0,2.9,0],[S*.5,F-1.3,L*.5],[S*.85,F-.3,L*.85]],.13,.05,4)}else for(const[S,F,L,N]of[[0,.75,0,.95],[.85,.5,.3,.7],[-.8,.5,.2,.72],[.1,.45,-.8,.66],[-.15,.4,.85,.6]])E(S,F,L,N,.8,14);e==="bush"&&o([[0,-.2,0],[0,.3,0],[0,.6,0]],.06,.03,4);const y=new an;y.setAttribute("position",new kt(f,3)),y.setAttribute("normal",new kt(M,3)),y.setAttribute("uv",new kt(m,2)),y.setAttribute("color",new kt(b,3)),y.setIndex(T);const p=Hn(i);p.computeVertexNormals();const u=p.attributes.uv;for(let S=0;S<u.count;S++)u.setXY(S,u.getY(S)*2,u.getX(S)*5);return[p,y]}export{Gn as P,cd as S,od as W,ld as a,Re as b,sd as c,Xe as d,yt as e,qt as f,md as g,ud as h,pd as i,fd as j,Wn as k,hd as l,Hn as m,ad as n,ti as s,pe as t,dd as w};
