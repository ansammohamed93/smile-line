import{M as j,O as Ce,B as le,F as E,S as R,U as K,V as T,W as Q,H as W,N as Pe,T as ye,C as _,a as g,A as Re,b as Ae,R as Fe,c as Be,d as De,L as Ue,e as Ee,f as Ne,g as ne,h as Oe,i as ze,j as Le,k as Ge,l as Ie,P as se,D as re,m as Ve,n as ke,s as Qe,o as We,p as He,q as je}from"./ink-DcP7brfE.js";const H={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class O{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ke=new Ce(-1,1,1,-1,0,1);class Xe extends le{constructor(){super(),this.setAttribute("position",new E([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new E([0,2,0,0,2,0],2))}}const Ye=new Xe;class J{constructor(e){this._mesh=new j(Ye,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ke)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ue extends O{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof R?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=K.clone(e.uniforms),this.material=new R({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new J(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class oe extends O{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const o=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),i.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),i.buffers.stencil.setClear(n),i.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(o.EQUAL,1,4294967295),i.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),i.buffers.stencil.setLocked(!0)}}class qe extends O{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Je{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new T);this._width=s.width,this._height=s.height,t=new Q(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:W}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ue(H),this.copyPass.material.blending=Pe,this.timer=new ye}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let o=0,i=this.passes.length;o<i;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),r.needsSwap){if(s){const n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}oe!==void 0&&(r instanceof oe?s=!0:r instanceof qe&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new T);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ze extends O{constructor(e,t,s=null,o=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _}render(e,t,s){const o=e.autoClear;e.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const $e={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class N extends O{constructor(e,t=1,s,o){super(),this.strength=t,this.radius=s,this.threshold=o,this.resolution=e!==void 0?new T(e.x,e.y):new T(256,256),this.clearColor=new _(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Q(i,r,{type:W,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const v=new Q(i,r,{type:W,depthBuffer:!1});v.texture.name="UnrealBloomPass.h"+f,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const P=new Q(i,r,{type:W,depthBuffer:!1});P.texture.name="UnrealBloomPass.v"+f,P.texture.generateMipmaps=!1,this.renderTargetsVertical.push(P),i=Math.round(i/2),r=Math.round(r/2)}const n=$e;this.highPassUniforms=K.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new R({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new T(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const x=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=x,this.bloomTintColors=[new g(1,1,1),new g(1,1,1),new g(1,1,1),new g(1,1,1),new g(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=K.clone(H.uniforms),this.blendMaterial=new R({uniforms:this.copyUniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader,premultipliedAlpha:!0,blending:Re,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _,this._oldClearAlpha=1,this._basic=new Ae,this._fsQuad=new J(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(s,o);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,o),this.renderTargetsVertical[i].setSize(s,o),this.separableBlurMaterials[i].uniforms.invSize.value=new T(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(e,t,s,o,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=N.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=N.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],s=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(s*s))/s);const o=[],i=[];for(let r=1;r<e;r+=2){const n=t[r],l=r+1<e?t[r+1]:0,x=n+l;o.push((r*n+(r+1)*l)/x),i.push(x)}return new R({defines:{KERNEL_PAIRS:o.length},uniforms:{colorTexture:{value:null},invSize:{value:new T(.5,.5)},direction:{value:new T(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:o},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new R({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}N.BlurDirectionX=new T(1,0);N.BlurDirectionY=new T(0,1);const k={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class et extends O{constructor(){super(),this.isOutputPass=!0,this.uniforms=K.clone(k.uniforms),this.material=new Fe({name:k.name,uniforms:this.uniforms,vertexShader:k.vertexShader,fragmentShader:k.fragmentShader}),this._fsQuad=new J(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===De&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ue?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ee?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ne?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ne?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oe?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ze?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Le&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const tt=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,it=`
  varying vec3 vDir;
  uniform vec3 uBase;
  uniform vec3 uBand;
  uniform vec3 uGlow;
  uniform vec3 uGlowDir;
  uniform float uPower;
  uniform float uSideFloor;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    // One broad light low on the left, falling off across the frame: bright lit air on
    // the model's side, a deeper field on the type side. No horizon edge anywhere.
    float g = max(dot(d, normalize(uGlowDir)), 0.0);
    float side = mix(uSideFloor, 1.0, pow(g, 1.4));
    // crown: clean pale green-blue. Low: warm cream. Nothing in between goes muddy.
    vec3 col = uBase;
    col = mix(col, uBand * side, smoothstep(0.34, 0.02, h));
    float vert = exp(-max(h, 0.0) * 18.0);
    col += uGlow * pow(g, 3.0) * vert * 0.30 * uPower;
    col += uGlow * pow(g, 18.0) * vert * 0.55 * uPower;
    col = mix(col, uBand * 0.86 * side, smoothstep(0.01, -0.30, h));
    float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    col += (n - 0.5) * 0.0035;
    gl_FragColor = vec4(col, 1.0);
  }
`;function st(a){const e={uBase:{value:new _(a.skyBase)},uBand:{value:new _(a.skyBand)},uGlow:{value:new _(a.glow)},uGlowDir:{value:new g(...a.glowDir).normalize()},uPower:{value:a.glowPower},uSideFloor:{value:a.skySideFloor??.72}},t=new j(new Ge(220,40,24),new R({uniforms:e,vertexShader:tt,fragmentShader:it,side:Ie,depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=-10,{mesh:t,setGlow(s){e.uPower.value=s},setGlowDirection(s,o,i){e.uGlowDir.value.set(s,o,i).normalize()}}}const rt=`
  uniform vec3 uNear;
  uniform vec3 uFar;
  uniform float uLightSide;
  varying vec2 vUv;
  varying vec3 vW;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    // lit from the same side as the sky, so the floor reads as a lit surface
    float l = clamp(0.58 - vW.x / 120.0, 0.0, 1.0);
    // uLightSide scales how much the floor follows the sky's lit side
    vec3 col = mix(uNear, uFar, smoothstep(0.0, 0.85, r)) * (1.0 - uLightSide * 0.30 + uLightSide * 0.60 * l);
    // a touch deeper right under the model, so the low lines always have a ground
    col *= 1.0 - 0.17 * exp(-dot(vW.xz, vW.xz) / 320.0);
    float a = (1.0 - smoothstep(0.10, 0.66, r)) * 0.96;
    gl_FragColor = vec4(col, a);
  }
`;function ot(a){const e=new j(new se(260,260),new R({uniforms:{uNear:{value:new _(a.groundNear)},uFar:{value:new _(a.groundFar)},uLightSide:{value:a.groundLightSide}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:rt,transparent:!0,depthWrite:!1,side:re}));e.rotation.x=-Math.PI/2,e.position.y=-.02,e.renderOrder=-5;const t=new j(new se(46,40),new R({uniforms:{uA:{value:a.shadowAlpha},uTint:{value:new _(...a.shadowColor)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec2 vUv; uniform float uA; uniform vec3 uTint;
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float d = length(p * vec2(0.82, 1.0));
          gl_FragColor = vec4(uTint, smoothstep(1.0, 0.05, d) * uA);
        }`,transparent:!0,depthWrite:!1,side:re}));return t.rotation.x=-Math.PI/2,t.position.y=.005,t.renderOrder=-4,{ground:e,shadow:t}}function at(a,{extent:e=46,step:t=2.6}={}){const s=a.gridColor,o=a.gridOpacity,i=[],r=[],n=[],l=[],x=Math.round(e/t),f=(m,u,y,F)=>{const w=Math.hypot(m,u),D=Math.hypot(y,F),b=Math.max(0,1-w/e)**1.6,B=Math.max(0,1-D/e)**1.6,z=Math.min(.95,w/e)*.7,U=Math.min(.95,D/e)*.7;i.push(m,0,u,y,0,F),r.push(0,1),n.push(z,U),l.push(b,B)};for(let m=-x;m<=x;m+=1){const u=m*t;Math.abs(u)>16?(f(u,-e,u,e),f(-e,u,e,u)):(f(u,-e,u,-12),f(u,12,u,e),f(-e,u,-18,u),f(18,u,e,u))}const v=new le;v.setAttribute("position",new E(i,3)),v.setAttribute("aT",new E(r,1)),v.setAttribute("aOff",new E(n,1)),v.setAttribute("aFade",new E(l,1));const P=Ve({color:s,opacity:o,head:0}),A=new ke(v,P);return A.frustumCulled=!1,{lines:A,material:P}}const M=(a,e=0,t=1)=>a<e?e:a>t?t:a,L=a=>{const e=M(a);return e*e*(3-2*e)},ae=a=>1-Math.pow(1-M(a),3),G=(a,e,t)=>a+(e-a)*t,lt={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.3},uGrain:{value:.01},uShadowTint:{value:new g(.92,1.02,.97)},uHighTint:{value:new g(1.04,1,.94)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    uniform vec3 uShadowTint;
    uniform vec3 uHighTint;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 p = vUv - 0.5;
      float v = pow(length(p * vec2(1.12, 1.0)) * 1.42, 2.1);
      c.rgb *= 1.0 - v * uVignette;
      // shadows toward the site's green, highlights toward the sand of the lines
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(c.rgb * uShadowTint, c.rgb * uHighTint, smoothstep(0.15, 0.75, l));
      float n = fract(sin(dot(vUv * (uTime + 1.0), vec2(12.9898, 78.233))) * 43758.5453);
      c.rgb += (n - 0.5) * uGrain;
      gl_FragColor = c;
    }
  `};function ut(a,e){if(!e||!e.palette||!e.shots||!e.createObject)throw new Error("createLightScene needs a site: { palette, shots, createObject }");const t=e.palette,s=e.shots,o=e.introTo??.7,i=e.introSeconds??2.6;Qe(t);const r=new We({canvas:a,antialias:!0,alpha:!1,stencil:!1});r.toneMapping=ne,r.toneMappingExposure=t.exposure,r.setClearColor(new _(t.clear),1);const n=new He,l=new je(38,1,.6,300),x=st(t);n.add(x.mesh);const{ground:f,shadow:v}=ot(t);n.add(f,v);const P=at(t,{});n.add(P.lines);const A=e.createObject(t);n.add(A.root),window.__heroScene=n,window.__heroRoot=A.root;let m=1,u=1,y=!1,F=!0,w=0,D=0,b=0,B=0,z=!1,U=0,X=0,Y=null,I=null;const S=new Je(r);S.addPass(new Ze(n,l));const Z=new N(new T(720,450),t.bloom.strength,t.bloom.radius,t.bloom.threshold);S.addPass(Z);const V=new ue(lt);V.uniforms.uVignette.value=t.grade.vignette,V.uniforms.uGrain.value=t.grade.grain,S.addPass(V),S.addPass(new et);const he=1.5;function $(h,C){m=Math.max(1,Math.floor(h)),u=Math.max(1,Math.floor(C));const c=Number(new URLSearchParams(window.location.search).get("q")),d=c>.3&&c<=1?c:1,p=Math.min(window.devicePixelRatio||1,he)*d;r.setPixelRatio(p),r.setSize(m,u,!1),S.setPixelRatio(p),S.setSize(m,u),y=m/u<.95,l.fov=y?50:38,l.aspect=m/u,l.updateProjectionMatrix(),Z.resolution.set(m*.5,u*.5)}function fe(h){for(let C=0;C<s.length-1;C+=1){const c=s[C],d=s[C+1];if(h<=d.p||C===s.length-2){const p=L(M((h-c.p)/(d.p-c.p)));return{r:G(c.r,d.r,p),elev:G(c.elev,d.elev,p),az:G(c.az,d.az,p),tx:G(c.tx,d.tx,p),ty:G(c.ty,d.ty,p)}}}return s[0]}const ee=new g,te=new g;function ce(h){I!=null?b=I:b+=h,I!=null?w=D:w+=(D-w)*Math.min(1,h*5),B||(B=performance.now());const C=Y??(z?i:(performance.now()-B)/1e3),c=ae(M(C/i));X=o*c+(1-o)*L(M(w/.6)),A.setBuild(X),A.setPower(M((X-.18)/.72),b),A.setIdle(b),P.material.uniforms.uReveal.value=.55+.55*L(M(w/.5)),x.setGlow(t.glowPower*(1.9+.9*L(M((w-.2)/.8))));const d=fe(w);U=d.az+Math.sin(b*.17)*.03;const p=d.elev+Math.sin(b*.12+1.1)*.004,q=(d.r+Math.sin(b*.09)*.25)*(y?(F?e.narrowRadius:e.narrowRadiusLtr)??e.narrowRadius??1.55:F?1:1.25),ie=y?.4:d.tx,be=y?ie:ie*(F?1:-1.3),Se=y?d.ty+(F?e.narrowTargetY??1.4:e.narrowTargetYLtr??e.narrowTargetY??1.4):d.ty;ee.set(be,Se,0),te.set(Math.sin(U)*Math.cos(p)*q,Math.sin(p)*q+1.6,Math.cos(U)*Math.cos(p)*q),l.position.copy(te),l.lookAt(ee),V.uniforms.uTime.value=Math.floor(b*24)/24,S.render()}function de(h){const c=(h==="price"?new g(2.4,7.4,4):new g(-2.2,7.2,.6)).project(l);return{x:(c.x*.5+.5)*m,y:(-c.y*.5+.5)*u,visible:c.z>-1&&c.z<1}}function me(h){D=M(h)}function pe(h){Y=h}function ge(h){I=h}function ve(){z=!0,B=-i*1e3}function we(){}function Me(h){F=!!h}function Te(){if(z)return 1;const h=B?(performance.now()-B)/1e3:0;return o*ae(M(h/i))+(1-o)*L(M(w/.6))}function _e(){return U}function xe(){var h;(h=S.dispose)==null||h.call(S),r.dispose()}return $(1,1),{setSize:$,setTheme:we,setMirror:Me,setProgress:me,setForcedIntro:pe,setForcedClock:ge,skipIntro:ve,render:ce,project:de,getAzimuth:_e,getBuild:Te,dispose:xe}}export{ut as createLightScene};
