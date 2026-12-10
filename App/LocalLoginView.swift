import SwiftUI
import LocalAuthentication

/// Authentication gates only this device's offline content.
struct LocalLoginView: View {
    let onUnlock: () -> Void
    @State private var useGesture = false
    @State private var selected: [Int] = []
    @State private var finger: CGPoint?
    @State private var message = "请选择登录方式"
    @State private var authenticating = false
    private let expected = [0, 3, 6, 7, 8]

    var body: some View {
        VStack(spacing: 0) {
            HStack {
                Image(systemName: "lock.shield").foregroundColor(.gray)
                Spacer()
                Text("安全登录").font(.headline)
                Spacer()
                Image(systemName: "lock.shield").hidden()
            }.padding(.horizontal, 24).padding(.top, 16)
            Spacer(minLength: 24)
            Image(systemName: "person.crop.circle.fill")
                .font(.system(size: 70)).foregroundColor(Color(red: 0.78, green: 0, blue: 0.16))
            Text("欢迎回来").font(.system(size: 25, weight: .semibold)).padding(.top, 18)
            Text(message).font(.system(size: 14)).foregroundColor(.secondary)
                .multilineTextAlignment(.center).frame(minHeight: 42).padding(.horizontal, 25).padding(.top, 8)
            if useGesture {
                patternGrid.frame(width: 270, height: 270).padding(.top, 12)
                Button("确认手势") { validatePattern() }
                    .font(.system(size: 15)).disabled(selected.isEmpty)
                    .padding(.top, 8)
                Button("重新绘制") { selected = []; finger = nil; message = "请绘制登录手势" }
                    .font(.system(size: 14)).padding(.top, 10)
            } else {
                Image(systemName: "faceid").font(.system(size: 66)).foregroundColor(.secondary)
                    .frame(height: 160)
                Button(action: authenticateFace) {
                    Text(authenticating ? "正在验证…" : "面容 ID 登录")
                        .font(.system(size: 17, weight: .semibold))
                        .frame(maxWidth: .infinity).frame(height: 48)
                        .background(Color(red: 0.83, green: 0, blue: 0.18)).foregroundColor(.white).cornerRadius(24)
                }.disabled(authenticating).padding(.horizontal, 40)
            }
            Button(useGesture ? "使用面容 ID 登录" : "使用手势登录") {
                selected = []; finger = nil
                useGesture.toggle()
                message = useGesture ? "请绘制登录手势" : "请使用本机已录入的面容验证"
            }.font(.system(size: 15)).foregroundColor(Color(red: 0.78, green: 0, blue: 0.16))
                .disabled(authenticating).padding(.top, 26)
            Spacer(minLength: 24)
            Text("本机验证 · 离线使用").font(.system(size: 12)).foregroundColor(.secondary).padding(.bottom, 24)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color.white).preferredColorScheme(.light)
    }

    private func point(_ index: Int) -> CGPoint {
        CGPoint(x: CGFloat(45 + (index % 3) * 90), y: CGFloat(45 + (index / 3) * 90))
    }

    private var patternGrid: some View {
        ZStack {
            Path { path in
                guard let first = selected.first else { return }
                path.move(to: point(first))
                for index in selected.dropFirst() { path.addLine(to: point(index)) }
                if let current = finger { path.addLine(to: current) }
            }.stroke(Color(red: 0.8, green: 0, blue: 0.18), style: StrokeStyle(lineWidth: 3, lineCap: .round, lineJoin: .round))
            ForEach(0..<9, id: \.self) { index in
                Button {
                    appendPoint(index)
                } label: {
                    Circle().fill(selected.contains(index) ? Color(red: 0.8, green: 0, blue: 0.18) : Color.white)
                        .overlay(Circle().stroke(selected.contains(index) ? Color(red: 0.8, green: 0, blue: 0.18) : Color.gray.opacity(0.5), lineWidth: 1.5))
                        .frame(width: 18, height: 18).frame(width: 44, height: 44)
                }.position(point(index)).accessibilityLabel("手势点 \(index + 1)")
            }
        }
        .contentShape(Rectangle())
        .simultaneousGesture(DragGesture(minimumDistance: 0, coordinateSpace: .local)
            .onChanged { value in
                finger = value.location
                for index in 0..<9 {
                    let p = point(index)
                    if hypot(p.x - value.location.x, p.y - value.location.y) < 26 {
                        appendPoint(index); break
                    }
                }
            }
            .onEnded { value in
                finger = nil
                // A tap supports accessibility point selection; a continuous draw submits immediately.
                if hypot(value.translation.width, value.translation.height) > 12 { validatePattern() }
            })
    }

    private func appendPoint(_ index: Int) {
        guard !selected.contains(index) else { return }
        if let last = selected.last {
            let dx = index % 3 - last % 3, dy = index / 3 - last / 3
            if (abs(dx) == 2 && dy == 0) || (abs(dy) == 2 && dx == 0) || (abs(dx) == 2 && abs(dy) == 2) {
                let middle = (last + index) / 2
                if !selected.contains(middle) { selected.append(middle) }
            }
        }
        selected.append(index)
    }

    private func validatePattern() {
        if selected == expected {
            message = "验证成功"
            onUnlock()
        } else {
            selected = []; finger = nil
            message = "手势不正确，请重新绘制"
        }
    }

    private func authenticateFace() {
        let context = LAContext()
        context.localizedCancelTitle = "取消"
        context.localizedFallbackTitle = ""
        var error: NSError?
        guard context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &error), context.biometryType == .faceID else {
            message = "面容 ID 暂不可用，请检查系统设置或使用手势登录"
            return
        }
        authenticating = true
        context.evaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, localizedReason: "解锁本机离线应用") { success, _ in
            DispatchQueue.main.async {
                authenticating = false
                if success { onUnlock() }
                else { message = "面容验证未完成，可重试或使用手势登录" }
            }
        }
    }
}
