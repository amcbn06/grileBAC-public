#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("efic.in");

int main()
{
    int n;
    fin >> n;                           // 1 <= n <= 3000
    long long c;

    c = 0;                              // A: pas 1
    for (int i = 1; i <= n; i++) c++;
    cout << "A (i++): " << c << "\n";

    c = 0;                              // B: i se dubleaza
    for (int i = 1; i <= n; i *= 2) c++;
    cout << "B (i*=2): " << c << "\n";

    c = 0;                              // C: cicluri independente
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++) c++;
    cout << "C (i, j<=n): " << c << "\n";

    c = 0;                              // D: j depinde de i
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= i; j++) c++;
    cout << "D (j<=i): " << c << "\n";

    c = 0;                              // E: liniar x logaritmic
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j *= 2) c++;
    cout << "E (j*=2): " << c << "\n";

    c = 0;                              // F: pasul depinde de i
    for (int i = 1; i <= n; i++)
        for (int j = i; j <= n; j += i) c++;
    cout << "F (j+=i): " << c << "\n";

    c = 0;                              // G: n se injumatateste
    for (int x = n; x > 0; x /= 2) c++;
    cout << "G (x/=2): " << c << "\n";

    c = 0;                              // H: pana la radacina
    for (int i = 1; (long long)i * i <= n; i++) c++;
    cout << "H (i*i<=n): " << c << "\n";
    return 0;
}
