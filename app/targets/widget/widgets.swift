import WidgetKit
import SwiftUI

// Lê o App Group que o app (React Native) escreve via ExtensionStorage,
// ver app/src/notificacoes/fichaEmergenciaIOS.ts. Nunca lê o resto do app
// (sync, guias), só os campos da ficha de emergência, de propósito.
private let grupoApp = "group.br.com.lavinialencar.acervo"

struct FichaEmergenciaEntry: TimelineEntry {
    let date: Date
    let ativa: Bool
    let nome: String
    let tipoSanguineo: String
    let contatoNome: String
    let contatoTelefone: String
}

struct FichaEmergenciaProvider: TimelineProvider {
    func placeholder(in context: Context) -> FichaEmergenciaEntry {
        FichaEmergenciaEntry(date: Date(), ativa: true, nome: "Nome", tipoSanguineo: "O+", contatoNome: "Contato", contatoTelefone: "")
    }

    func getSnapshot(in context: Context, completion: @escaping (FichaEmergenciaEntry) -> Void) {
        completion(lerEntradaAtual())
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<FichaEmergenciaEntry>) -> Void) {
        // Sem agenda de horário: só reatualiza quando o app chama
        // ExtensionStorage.reloadWidget() depois de salvar a ficha.
        completion(Timeline(entries: [lerEntradaAtual()], policy: .never))
    }

    private func lerEntradaAtual() -> FichaEmergenciaEntry {
        let dados = UserDefaults(suiteName: grupoApp)
        return FichaEmergenciaEntry(
            date: Date(),
            ativa: dados?.bool(forKey: "fichaAtiva") ?? false,
            nome: dados?.string(forKey: "fichaNome") ?? "",
            tipoSanguineo: dados?.string(forKey: "fichaTipoSanguineo") ?? "",
            contatoNome: dados?.string(forKey: "fichaContatoNome") ?? "",
            contatoTelefone: dados?.string(forKey: "fichaContatoTelefone") ?? ""
        )
    }
}

struct FichaEmergenciaWidgetView: View {
    var entry: FichaEmergenciaProvider.Entry

    var body: some View {
        if !entry.ativa {
            Text("Ficha de emergência desativada")
                .font(.caption2)
        } else {
            VStack(alignment: .leading, spacing: 1) {
                Text(entry.nome.isEmpty ? "Ficha de emergência" : entry.nome)
                    .font(.headline)
                    .lineLimit(1)
                if !entry.tipoSanguineo.isEmpty {
                    Text("Tipo \(entry.tipoSanguineo)")
                        .font(.caption)
                }
                if !entry.contatoNome.isEmpty {
                    Text(entry.contatoNome + (entry.contatoTelefone.isEmpty ? "" : " · " + entry.contatoTelefone))
                        .font(.caption2)
                        .lineLimit(1)
                }
            }
        }
    }
}

struct FichaEmergenciaWidget: Widget {
    let kind: String = "FichaEmergenciaWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: FichaEmergenciaProvider()) { entry in
            FichaEmergenciaWidgetView(entry: entry)
                .containerBackground(for: .widget) { Color.clear }
        }
        .configurationDisplayName("Ficha de emergência")
        .description("Tipo sanguíneo e contato de emergência, direto na tela de bloqueio.")
        .supportedFamilies([.accessoryRectangular, .accessoryInline])
    }
}

#Preview(as: .accessoryRectangular) {
    FichaEmergenciaWidget()
} timeline: {
    FichaEmergenciaEntry(date: .now, ativa: true, nome: "Lavínia", tipoSanguineo: "O+", contatoNome: "Mãe", contatoTelefone: "(91) 90000-0000")
}
